import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../global/misc/statuses";
import { API } from "../http";

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    admins: [],
    selectedAdmin: null,
    status: STATUSES.SUCCESS,
    error: null,
  },
  reducers: {
    setAdmins(state, action) {
      state.admins = action.payload;
      state.error = null;
    },
    setSelectedAdmin(state, action) {
      state.selectedAdmin = action.payload;
      state.error = null;
    },
    clearSelectedAdmin(state) {
      state.selectedAdmin = null;
    },
    removeAdmin(state, action) {
      state.admins = state.admins.filter(
        (admin) => admin.id !== action.payload
      );
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
      state.status = STATUSES.ERROR;
    },
  },
});

export const {
  setAdmins,
  setSelectedAdmin,
  clearSelectedAdmin,
  removeAdmin,
  setStatus,
  setError,
} = adminSlice.actions;

export default adminSlice.reducer;

/* ===================== THUNKS ===================== */

// 🔹 Fetch all admins
export const fetchAdmins = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.get("/auth/admins", {
      headers: { Authorization: token },
    });

    dispatch(setAdmins(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to fetch admins")
    );
  }
};

// 🔹 Fetch single admin by id
export const fetchAdminById = (id) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.get(`/auth/admin/${id}`, {
      headers: { Authorization: token },
    });

    dispatch(setSelectedAdmin(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to load admin")
    );
  }
};

// 🔹 Update admin (IMAGE + DATA)
export const updateAdmin = (id, data) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    const res = await API.patch(`/auth/user/${id}`, formData, {
      headers: {
        Authorization: token,
        "Content-Type": "multipart/form-data",
      },
    });

    dispatch(setSelectedAdmin(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to update admin")
    );
  }
};

// 🔹 Delete admin
export const deleteAdmin = (id) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    await API.delete(`/auth/user/${id}`, {
      headers: { Authorization: token },
    });

    dispatch(removeAdmin(id));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to delete admin")
    );
  }
};
