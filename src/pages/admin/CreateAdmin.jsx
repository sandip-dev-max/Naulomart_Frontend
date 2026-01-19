import { useState } from "react";
import { useDispatch } from "react-redux";
import { registerAdmin } from "../../store/authSlice";
import toast from "react-hot-toast";
import { Eye, EyeOff, ShieldPlus } from "lucide-react";

const CreateAdmin = () => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    const result = await dispatch(registerAdmin(form));

    if (result?.type?.endsWith("/fulfilled")) {
      toast.success("Admin created successfully");
      setForm({ name: "", email: "", password: "", role: "admin" });
    }

    if (result?.type?.endsWith("/rejected")) {
      toast.error(result.payload || "Failed to create admin");
    }
  };

  return (
    <div className="min-h-full flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-full bg-purple-100 text-purple-700">
            <ShieldPlus />
          </div>
          <h2 className="text-xl font-semibold">Create Admin</h2>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded px-4 py-2"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded px-4 py-2"
            required
          />

          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full border rounded px-4 py-2 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button className="w-full bg-purple-600 text-white py-2 rounded">
            Create Admin
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateAdmin;
