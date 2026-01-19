import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, loginUser } from "../../store/authSlice";
import { STATUSES } from "../../global/misc/statuses";
import { X, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const SignUp = ({ onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const redirectedRef = useRef(false);

  const { status, token, data, error } = useSelector((state) => state.auth);

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (status === STATUSES.ERROR && error) {
      toast.error(error);
    }
  }, [status, error]);

  useEffect(() => {
    if (!token || !data?.role || redirectedRef.current) return;

    redirectedRef.current = true;
    toast.success("Logged in successfully");
    onClose?.();

    if (data.role === "admin" || data.role === "superadmin") {
      navigate("/admin", { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  }, [token, data, navigate, onClose]);

  const handleLogin = (e) => {
    e.preventDefault();
    redirectedRef.current = false;
    dispatch(loginUser(loginData));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    dispatch(registerUser(userData)).then(() => {
      toast.success("Registered successfully. Please login.");
      setIsLogin(true);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500">
          <X />
        </button>

        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        {/* TOGGLE */}
        <div className="flex bg-gray-100 rounded-full p-1 mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-2 rounded-full ${
              isLogin ? "bg-blue-600 text-white" : ""
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-2 rounded-full ${
              !isLogin ? "bg-blue-600 text-white" : ""
            }`}
          >
            Signup
          </button>
        </div>

        {isLogin ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full border px-4 py-3 rounded"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full border px-4 py-3 rounded"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 rounded">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full border px-4 py-3 rounded"
              value={userData.name}
              onChange={(e) =>
                setUserData({ ...userData, name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border px-4 py-3 rounded"
              value={userData.email}
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
            />
            <div className="relative">
              <input
                type={showSignupPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full border px-4 py-3 rounded"
                value={userData.password}
                onChange={(e) =>
                  setUserData({ ...userData, password: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() =>
                  setShowSignupPassword(!showSignupPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showSignupPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 rounded">
              Sign Up
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SignUp;
