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
    return <p className="p-8 text-center">Loading...</p>;

  if (error)
    return <p className="p-8 text-center text-red-500">{error}</p>;

  if (!selectedAdmin) return null;

  return (
    <div className="w-full  mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl shadow-lg">
        <div className="flex items-center gap-4">
          <img
            src={
              selectedAdmin.profileImage
                ? `${import.meta.env.VITE_API_URL}/uploads/${selectedAdmin.profileImage}`
                : "/avatar.png"
            }
            className="h-20 w-20 rounded-full object-cover ring-4 ring-white/40"
            alt="Profile"
          />
          <div className="text-white">
            <h2 className="text-2xl font-semibold">
              {selectedAdmin.name}
            </h2>
            <p className="text-sm opacity-90">
              {selectedAdmin.email}
            </p>
          </div>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-white"
        >
          <Pencil size={16} />
          Edit Profile
        </button>
      </div>

      {/* Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

      {open && (
        <EditAdminModal
          admin={selectedAdmin}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
};

const Info = ({ Icon, label, value }) => (
  <div className="flex gap-3 bg-gray-50 rounded-xl p-4">
    {Icon && <Icon size={20} className="text-blue-500 mt-1" />}
    <div>
      <p className="text-xs text-gray-500 uppercase">{label}</p>
      <p className="font-medium text-gray-800">
        {value || "—"}
      </p>
    </div>
  </div>
);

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
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl w-full max-w-lg p-6 relative space-y-5"
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X />
        </button>

        <h3 className="text-2xl font-semibold text-center">
          Edit Profile
        </h3>

        {/* Image */}
        <div className="flex flex-col items-center">
          <label className="cursor-pointer relative">
            <img
              src={preview}
              className="w-28 h-28 rounded-full object-cover ring-4 ring-blue-100"
              alt="Preview"
            />
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => {
                if (!e.target.files?.[0]) return;
                setImage(e.target.files[0]);
                setPreview(URL.createObjectURL(e.target.files[0]));
              }}
            />
          </label>
          <p className="text-xs text-gray-500 mt-2">
            Click image to upload
          </p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {["name", "number", "address", "dateOfBirth"].map((field) => (
            <input
              key={field}
              value={form[field]}
              onChange={(e) =>
                setForm({ ...form, [field]: e.target.value })
              }
              placeholder={field}
              className="border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          ))}

          {/* ✅ MOBILE-FRIENDLY GENDER */}
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-500 mb-2">
              Gender
            </label>

            <div className="flex gap-4">
              {["Male", "Female"].map((g) => (
                <label
                  key={g}
                  className={`flex-1 border rounded-lg py-3 text-center cursor-pointer transition
                    ${
                      form.gender === g
                        ? "border-blue-500 bg-blue-50 text-blue-600"
                        : "border-gray-300"
                    }`}
                >
                  <input
                    type="radio"
                    value={g}
                    checked={form.gender === g}
                    onChange={(e) =>
                      setForm({ ...form, gender: e.target.value })
                    }
                    className="hidden"
                  />
                  {g}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Save */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default AdminProfile;
