import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  fetchAdminById,
  clearSelectedAdmin,
  updateAdmin,
} from "../../store/adminSlice";
import { STATUSES } from "../../global/misc/statuses";
import {
  Mail,
  ShieldCheck,
  Phone,
  MapPin,
  Calendar,
  Users,
  Pencil,
  X,
} from "lucide-react";

/* ================= ADMIN PROFILE ================= */

const AdminProfile = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const { selectedAdmin, status, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchAdminById(id));
    return () => dispatch(clearSelectedAdmin());
  }, [dispatch, id]);

  if (status === STATUSES.LOADING)
    return <p className="p-8 text-center">Loading...</p>;

  if (error) return <p className="p-8 text-center text-red-500">{error}</p>;

  if (!selectedAdmin) return null;

  return (
    <div className="w-full mx-auto p-6">
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
        {/* HEADER */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src={
                selectedAdmin.profileImage
                  ? `${import.meta.env.VITE_API_URL}/uploads/${selectedAdmin.profileImage}`
                  : "/avatar.png"
              }
              className="h-20 w-20 rounded-full object-cover ring-4 ring-white/40"
            />
            <div className="text-white">
              <h2 className="text-2xl font-semibold">{selectedAdmin.name}</h2>
              <p className="text-sm opacity-90">{selectedAdmin.email}</p>
            </div>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-lg text-white"
          >
            <Pencil size={16} /> Edit Profile
          </button>
        </div>

        {/* DETAILS */}
        <div className="p-8 grid sm:grid-cols-2 gap-6">
          <Info Icon={ShieldCheck} label="Role" value={selectedAdmin.role} />
          <Info Icon={Mail} label="Email" value={selectedAdmin.email} />
          <Info Icon={Phone} label="Phone" value={selectedAdmin.number} />
          <Info Icon={Users} label="Gender" value={selectedAdmin.gender} />
          <Info
            Icon={Calendar}
            label="Date of Birth"
            value={selectedAdmin.dateOfBirth}
          />
          <Info Icon={MapPin} label="Address" value={selectedAdmin.address} />
        </div>
      </div>

      {open && (
        <EditAdminModal admin={selectedAdmin} onClose={() => setOpen(false)} />
      )}
    </div>
  );
};

/* ================= INFO ================= */

const Info = ({ Icon, label, value }) => (
  <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
    {Icon && <Icon size={18} className="text-blue-500 mt-1" />}
    <div>
      <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
      <p className="font-medium text-gray-800">{value || "—"}</p>
    </div>
  </div>
);

/* ================= EDIT MODAL ================= */

const EditAdminModal = ({ admin, onClose }) => {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: admin.name || "",
    number: admin.number || "",
    address: admin.address || "",
    dateOfBirth: admin.dateOfBirth || "",
    gender: admin.gender || "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(
    admin.profileImage
      ? `${import.meta.env.VITE_API_URL}/uploads/${admin.profileImage}`
      : "/avatar.png",
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateAdmin(admin.id, { ...form, profileImage: image }));
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl relative"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X />
        </button>

        <h3 className="text-xl font-semibold mb-6">Edit Profile</h3>

        <div className="flex flex-col items-center mb-6">
          <label
            htmlFor="profileImage"
            className="relative group cursor-pointer"
          >
            <img
              src={preview}
              className="w-28 h-28 rounded-full object-cover ring-4 ring-blue-100"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <span className="text-white text-sm font-medium">Change</span>
            </div>
          </label>

          <input
            id="profileImage"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (!e.target.files?.[0]) return;
              setImage(e.target.files[0]);
              setPreview(URL.createObjectURL(e.target.files[0]));
            }}
          />

          <p className="text-xs text-gray-500 mt-2">Click image to upload</p>
        </div>

        <div className="space-y-3">
          {["name", "number", "address", "dateOfBirth"].map((field) => (
            <input
              key={field}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              placeholder={field}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ))}

          <select
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded-lg font-medium"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default AdminProfile;
