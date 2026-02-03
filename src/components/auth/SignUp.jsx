import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  registerUser,
  loginUser,
  forgotPassword,
  verifyOtp,
  resetPassword,
} from "../../store/authSlice";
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
  const [loginStep, setLoginStep] = useState("login");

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

  const [forgotEmail, setForgotEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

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

  const handleSignup = async (e) => {
    e.preventDefault();
    const res = await dispatch(registerUser(userData));

    if (res.success) {
      toast.success("Registered successfully. Please login.");
      setUserData({ name: "", email: "", password: "" });
      setIsLogin(true);
      setLoginStep("login");
    } else {
      toast.error(res.message || "Signup failed");
    }
  };

  const handleSendOtp = async () => {
    if (!forgotEmail) return toast.error("Please enter your email");
    await dispatch(forgotPassword(forgotEmail));
    setLoginStep("verifyOtp");
  };

  const handleVerifyOtp = async () => {
    if (!otp || !forgotEmail) return toast.error("Please enter OTP");
    await dispatch(verifyOtp({ email: forgotEmail, otp }));
    setLoginStep("resetPassword");
  };

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword)
      return toast.error("Please enter all password fields");
    if (newPassword !== confirmPassword)
      return toast.error("Passwords do not match");
    await dispatch(resetPassword({ newPassword, confirmPassword }));
    toast.success("Password reset successful! Please login.");
    setIsLogin(true);
    setLoginStep("login");

    setForgotEmail("");
    setOtp("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500"
          aria-label="Close"
        >
          <X />
        </button>

        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <div className="flex bg-gray-100 rounded-full p-1 mb-6">
          <button
            onClick={() => {
              setIsLogin(true);
              setLoginStep("login");
            }}
            className={`w-1/2 py-2 rounded-full ${
              isLogin ? "bg-blue-600 text-white" : ""
            }`}
          >
            Login
          </button>
          <button
            onClick={() => {
              setIsLogin(false);
              setLoginStep("login");
            }}
            className={`w-1/2 py-2 rounded-full ${
              !isLogin ? "bg-blue-600 text-white" : ""
            }`}
          >
            Signup
          </button>
        </div>

        {isLogin ? (
          <>
            {loginStep === "login" && (
              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border px-4 py-3 rounded"
                  value={loginData.email}
                  onChange={(e) =>
                    setLoginData({ ...loginData, email: e.target.value })
                  }
                  required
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
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <div className="text-right mb-4">
                  <button
                    type="button"
                    className="text-blue-600 hover:underline text-sm"
                    onClick={() => setLoginStep("forgot")}
                  >
                    Forgot Password?
                  </button>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded">
                  Login
                </button>
              </form>
            )}

            {loginStep === "forgot" && (
              <div className="space-y-4">
                <p>Enter your email to receive OTP.</p>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border rounded-md px-4 py-3"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                />

                <button
                  onClick={handleSendOtp}
                  className="w-full bg-linear-to-r from-blue-900 to-blue-500 text-white py-3 rounded-md"
                >
                  Send OTP
                </button>

                <button
                  onClick={() => setLoginStep("login")}
                  className="mt-2 w-full text-center text-gray-600 underline"
                >
                  Back to Login
                </button>
              </div>
            )}

            {loginStep === "verifyOtp" && (
              <div className="space-y-4">
                <p>Enter the OTP sent to your email</p>

                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter OTP"
                  className="w-full border rounded-md px-4 py-3 text-center tracking-widest text-xl"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />

                <button
                  onClick={handleVerifyOtp}
                  className="w-full bg-linear-to-r from-blue-900 to-blue-500 text-white py-3 rounded-md"
                >
                  Verify OTP
                </button>

                <button
                  onClick={() => setLoginStep("forgot")}
                  className="mt-2 w-full text-center text-gray-600 underline"
                >
                  Resend OTP
                </button>
              </div>
            )}

            {loginStep === "resetPassword" && (
              <div className="space-y-4 relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="New Password"
                  className="w-full border rounded-md px-4 py-3"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-5 text-gray-500"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm New Password"
                  className="w-full border rounded-md px-4 py-3"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-20 text-gray-500"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>

                <button
                  onClick={handleResetPassword}
                  className="w-full bg-linear-to-r from-blue-900 to-blue-500 text-white py-3 rounded-md"
                >
                  Reset Password
                </button>
              </div>
            )}
          </>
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
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border px-4 py-3 rounded"
              value={userData.email}
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
              required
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
                required
              />
              <button
                type="button"
                onClick={() => setShowSignupPassword(!showSignupPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                aria-label={
                  showSignupPassword ? "Hide password" : "Show password"
                }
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
