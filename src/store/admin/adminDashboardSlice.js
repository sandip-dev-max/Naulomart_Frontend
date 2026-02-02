import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../../global/misc/statuses";
import axios from "axios";

const adminDashboardSlice = createSlice({
  name: "adminDashboard",
  initialState: {
    stats: null,
    status: STATUSES.SUCCESS,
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

export const { setDashboard, setStatus, setError } =
  adminDashboardSlice.actions;

export default adminDashboardSlice.reducer;

//
// 🔹 FETCH DASHBOARD
//
export const fetchAdminDashboard = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));

  try {
    const { token } = getState().auth;

    const res = await axios.get(
      "http://localhost:5050/admin/dashboard", // ✅ NO /api
      {
        headers: { Authorization: token }, // ✅ NO Bearer
      }
    );

    dispatch(setDashboard(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    console.error("Dashboard error 👉", err.response || err);
    dispatch(
      setError(err.response?.data?.message || "Failed to load dashboard")
    );
  }
};
