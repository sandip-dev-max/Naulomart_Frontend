import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../global/misc/statuses";
import { API } from "../http";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    data: localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null,
    token: localStorage.getItem("token") || "",
    resetToken: localStorage.getItem("resetToken") || "",
    status: STATUSES.SUCCESS,
    error: null,
  },
  reducers: {
    setUser(state, action) {
      state.data = action.payload;
      state.error = null;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    setToken(state, action) {
      state.token = action.payload;
      state.error = null;
      localStorage.setItem("token", action.payload);
    },
    setResetToken(state, action) {
      state.resetToken = action.payload;
      localStorage.setItem("resetToken", action.payload);
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
      state.status = STATUSES.ERROR;
    },
    logOut(state) {
      state.data = null;
      state.token = "";
      state.resetToken = "";
      state.error = null;
      state.status = STATUSES.SUCCESS;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("resetToken");
    },
  },
});

export const {
  setUser,
  setToken,
  setResetToken,
  setStatus,
  setError,
  logOut,
} = authSlice.actions;

export default authSlice.reducer;

// REGISTER NORMAL USER
export function registerUser(data) {
  return async (dispatch) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const res = await API.post("/auth", data);
      dispatch(setUser(res.data.data));
      dispatch(setStatus(STATUSES.SUCCESS));
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Registration failed")
      );
    }
  };
}

// LOGIN USER / ADMIN / SUPERADMIN
export function loginUser(data) {
  return async (dispatch) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const res = await API.post("/auth/user/login", data);
      const { token, user } = res.data.data;

      dispatch(setToken(token));
      dispatch(setUser(user));
      dispatch(setStatus(STATUSES.SUCCESS));
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Invalid email or password")
      );
    }
  };
}

// REGISTER ADMIN
export function registerAdmin(data) {
  return async (dispatch, getState) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const { token } = getState().auth;

      await API.post("/auth/admin/register", data, {
        headers: {
          Authorization: `${token}`,
        },
      });

      dispatch(setStatus(STATUSES.SUCCESS));

      return { success: true }; // ✅ Return success
    } catch (err) {
      const message = err.response?.data?.message || "Admin creation failed";
      dispatch(setError(message));
      return { success: false, message }; // ✅ Return failure
    }
  };
}


// FORGOT PASSWORD
export function forgotPassword(email) {
  return async (dispatch) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      await API.post("/auth/forgotPassword", { email });
      dispatch(setStatus(STATUSES.SUCCESS));
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Failed to send OTP")
      );
    }
  };
}

// VERIFY OTP
export function verifyOtp({ email, otp }) {
  return async (dispatch) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const res = await API.post("/auth/verifyOtp", { email, otp });
      dispatch(setResetToken(res.data.data.resetToken));
      dispatch(setStatus(STATUSES.SUCCESS));
    } catch (err) {
      dispatch(setError(err.response?.data?.message || "Invalid OTP"));
    }
  };
}

// RESET PASSWORD
export function resetPassword({ newPassword, confirmPassword }) {
  return async (dispatch, getState) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const { resetToken } = getState().auth;

      await API.post("/auth/resetPassword", {
        resetToken,
        newPassword,
        confirmPassword,
      });

      localStorage.removeItem("resetToken");
      dispatch(setResetToken(""));
      dispatch(setStatus(STATUSES.SUCCESS));
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Password reset failed")
      );
    }
  };
}
