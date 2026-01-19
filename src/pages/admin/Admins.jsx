import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdmins, deleteAdmin } from "../../store/adminSlice";
import { STATUSES } from "../../global/misc/statuses";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, Trash2, Shield } from "lucide-react";

const Admins = () => {
  const dispatch = useDispatch();
  const { admins, status, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchAdmins());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteAdmin(id));
    toast.success("Admin deleted");
  };

  return (
    <div className="p-6">
      <div className="bg-white rounded-xl shadow">
        <div className="p-5 border-b">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Shield size={20} /> Admin Management
          </h2>
        </div>

        {status === STATUSES.LOADING && (
          <p className="p-5 text-gray-500">Loading admins...</p>
        )}

        {error && <p className="p-5 text-red-500">{error}</p>}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {admins.map((admin) => (
                <tr
                  key={admin.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3 font-medium">{admin.name}</td>
                  <td className="p-3">{admin.email}</td>
                  <td className="p-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                      {admin.role}
                    </span>
                  </td>
                  <td className="p-3 flex justify-end gap-3">
                    <Link
                      to={`/admin/${admin.id}`}
                      className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    >
                      <Eye size={16} />
                      View
                    </Link>

                    <button
                      onClick={() => handleDelete(admin.id)}
                      className="text-red-600 hover:text-red-800 flex items-center gap-1"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {admins.length === 0 && status !== STATUSES.LOADING && (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No admins found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admins;
