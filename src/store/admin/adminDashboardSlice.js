import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../../global/misc/statuses";
import { APIAuthenticated } from "../../http";

const adminDashboardSlice = createSlice({
  name: "adminDashboard",
  initialState: {
    stats: null,
    status: STATUSES.IDLE,
    error: null,
  },
  reducers: {
    setDashboard(state, action) {
      state.stats = action.payload;
      state.error = null;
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

export const { setDashboard, setStatus, setError } = adminDashboardSlice.actions;

export default adminDashboardSlice.reducer;

/* ================= FETCH DASHBOARD ================= */
export const fetchAdminDashboard = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));

  try {
    const { token } = getState().auth;

    if (!token) throw new Error("No auth token found");

    // ✅ SEND RAW TOKEN (NO Bearer)
    APIAuthenticated.defaults.headers.common["Authorization"] = token;

    const res = await APIAuthenticated.get("/admin/dashboard");

    dispatch(setDashboard(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    console.error("Dashboard fetch error:", err.response || err.message || err);
    dispatch(
      setError(err.response?.data?.message || "Failed to load dashboard")
    );
  }
};
