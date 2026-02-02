import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdmins, deleteAdmin } from "../../store/adminSlice";
import { registerAdmin } from "../../store/authSlice";
import { STATUSES } from "../../global/misc/statuses";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, Trash2, Shield, ShieldPlus, EyeOff, Plus } from "lucide-react";

const Admins = () => {
  const dispatch = useDispatch();
  const { admins, status, error } = useSelector((state) => state.admin);

  const [showModal, setShowModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin",
  });

  useEffect(() => {
    dispatch(fetchAdmins());
  }, [dispatch]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerAdmin(form));

    if (result.success) {
      toast.success("Admin created successfully");
      setForm({ name: "", email: "", password: "", role: "admin" });
      setShowModal(false);
      dispatch(fetchAdmins());
    } else {
      toast.error(result.message || "Failed to create admin");
    }
  };

  const handleDelete = (id) => {
    dispatch(deleteAdmin(id));
    toast.success("Admin deleted");
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">

      {/* Header + Create Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <Shield size={20} /> Admin Management
        </h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg shadow hover:bg-purple-700 transition text-sm sm:text-base"
        >
          <Plus size={16} /> Create Admin
        </button>
      </div>

      {/* Admin List */}
      <div className="space-y-4">
        {status === STATUSES.LOADING && (
          <p className="text-gray-500">Loading admins...</p>
        )}
        {error && <p className="text-red-500">{error}</p>}

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-150">
              <thead className="bg-gray-100 text-gray-600 uppercase tracking-wider">
                <tr>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Role</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin, i) => (
                  <tr
                    key={admin.id}
                    className={`border-t transition hover:bg-gray-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                  >
                    <td className="p-3 font-medium">{admin.name}</td>
                    <td className="p-3 break-all">{admin.email}</td>
                    <td className="p-3">
                      <span className="px-2 py-1 rounded-full text-xs sm:text-sm bg-blue-100 text-blue-700">
                        {admin.role}
                      </span>
                    </td>
                    <td className="p-3 flex flex-wrap justify-end gap-2">
                      <Link
                        to={`/admin/${admin.id}`}
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm"
                      >
                        <Eye size={16} /> View
                      </Link>
                      <button
                        onClick={() => handleDelete(admin.id)}
                        className="text-red-600 hover:text-red-800 flex items-center gap-1 text-sm"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden flex flex-col gap-4">
          {admins.map((admin) => (
            <div key={admin.id} className="bg-white rounded-xl shadow p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-base">{admin.name}</h3>
                <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">{admin.role}</span>
              </div>
              <p className="text-sm break-all">{admin.email}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <Link
                  to={`/admin/${admin.id}`}
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Eye size={16} /> View
                </Link>
                <button
                  onClick={() => handleDelete(admin.id)}
                  className="flex items-center gap-1 text-red-600 hover:text-red-800 text-sm"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          ))}

          {admins.length === 0 && status !== STATUSES.LOADING && (
            <p className="text-center text-gray-500 py-4">No admins found</p>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full sm:w-11/12 md:max-w-md lg:max-w-lg relative transform transition-transform duration-200 scale-100">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 font-bold text-lg"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-full bg-purple-100 text-purple-700">
                <ShieldPlus />
              </div>
              <h2 className="text-xl font-semibold">Create Admin</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-400 focus:outline-none text-sm sm:text-base"
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-400 focus:outline-none text-sm sm:text-base"
                required
              />

              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 focus:ring-2 focus:ring-purple-400 focus:outline-none text-sm sm:text-base"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <button className="w-full bg-purple-600 text-white py-2 rounded-lg shadow hover:bg-purple-700 transition text-sm sm:text-base">
                Create Admin
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admins;
