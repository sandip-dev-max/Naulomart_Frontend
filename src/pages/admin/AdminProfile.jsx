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

  const { selectedAdmin, status, error } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    dispatch(fetchAdminById(id));
    return () => dispatch(clearSelectedAdmin());
  }, [dispatch, id]);

  if (status === STATUSES.LOADING)
    return <p className="p-6">Loading...</p>;

  if (error)
    return <p className="p-6 text-red-500">{error}</p>;

  if (!selectedAdmin) return null;

  const imageUrl = selectedAdmin.profileImage
    ? `${import.meta.env.VITE_API_URL}/uploads/${selectedAdmin.profileImage}`
    : "/avatar.png";

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl shadow">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white flex justify-between">
          <div className="flex gap-4 items-center">
            <img
              src={imageUrl}
              className="h-16 w-16 rounded-full object-cover border"
            />
            <div>
              <h2 className="text-xl font-semibold">
                {selectedAdmin.name}
              </h2>
              <p>{selectedAdmin.email}</p>
            </div>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded"
          >
            <Pencil size={16} /> Edit
          </button>
        </div>

        {/* DETAILS */}
        <div className="p-6 grid grid-cols-2 gap-4">
          <Info Icon={ShieldCheck} label="Role" value={selectedAdmin.role} />
          <Info Icon={Mail} label="Email" value={selectedAdmin.email} />
          <Info Icon={Phone} label="Phone" value={selectedAdmin.number} />
          <Info Icon={Users} label="Gender" value={selectedAdmin.gender} />
          <Info Icon={Calendar} label="DOB" value={selectedAdmin.dateOfBirth} />
          <Info Icon={MapPin} label="Address" value={selectedAdmin.address} />
        </div>
      </div>

      {open && (
        <EditAdminModal
          admin={selectedAdmin}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
};

/* ================= INFO ================= */

const Info = ({ Icon, label, value }) => (
  <div className="flex gap-2">
    <Icon size={16} className="text-gray-400" />
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p>{value || "—"}</p>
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
      : "/avatar.png"
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateAdmin(admin.id, { ...form, profileImage: image }));
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl w-full max-w-md"
      >
        <button onClick={onClose} className="float-right">
          <X />
        </button>

        <h3 className="text-lg font-semibold mb-4">Edit Profile</h3>

        <img
          src={preview}
          className="w-20 h-20 rounded-full object-cover mb-2"
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setImage(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
          }}
        />

        {["name", "number", "address", "dateOfBirth"].map((field) => (
          <input
            key={field}
            value={form[field]}
            onChange={(e) =>
              setForm({ ...form, [field]: e.target.value })
            }
            className="w-full border p-2 mt-2"
          />
        ))}

        <select
          value={form.gender}
          onChange={(e) =>
            setForm({ ...form, gender: e.target.value })
          }
          className="w-full border p-2 mt-2"
        >
          <option value="">Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white w-full mt-4 py-2 rounded"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default AdminProfile;
