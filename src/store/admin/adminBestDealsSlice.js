import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../../global/misc/statuses";
import { APIAuthenticated } from "../../http";

const initialState = {
  deals: [],
  status: STATUSES.IDLE,
  error: null,
};

const adminBestDealsSlice = createSlice({
  name: "adminBestDeals",
  initialState,
  reducers: {
    setDeals(state, action) {
      state.deals = action.payload || [];
      state.error = null;
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
    setError(state, action) {
      state.status = STATUSES.ERROR;
      state.error = action.payload;
    },
    resetState(state) {
      state.deals = [];
      state.status = STATUSES.IDLE;
      state.error = null;
    },
  },
});

export const { setDeals, setStatus, setError, resetState } = adminBestDealsSlice.actions;
export default adminBestDealsSlice.reducer;

// ======================= Async Thunks =======================

// Helper to get token
const getAuthHeader = (getState) => {
  const token = getState().auth.token;
  if (!token) throw new Error("No auth token found");
  return { Authorization: token }; // <-- NO Bearer
};

// Fetch all best deals
export const fetchBestDeals = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await APIAuthenticated.get("/admin/bestdeals", {
      headers: getAuthHeader(getState),
    });
    dispatch(setDeals(res.data.data || []));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || "Failed to fetch best deals"));
  }
};

// Add a new best deal
export const addBestDeal = ({ productName, categoryName, discountPercent }) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    await APIAuthenticated.post(
      "/admin/bestdeals",
      { productName, categoryName, discountPercent },
      { headers: getAuthHeader(getState) }
    );
    dispatch(fetchBestDeals());
  } catch (err) {
    dispatch(setError(err.response?.data?.message || "Failed to add best deal"));
  }
};

// Update a best deal
export const updateBestDeal = ({ bestDealId, discountPercent, isActive }) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    await APIAuthenticated.put(
      `/admin/bestdeals/${bestDealId}`,
      { discountPercent, isActive },
      { headers: getAuthHeader(getState) }
    );
    dispatch(fetchBestDeals());
  } catch (err) {
    dispatch(setError(err.response?.data?.message || "Failed to update best deal"));
  }
};

// Delete a best deal
export const deleteBestDeal = (bestDealId) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    await APIAuthenticated.delete(`/admin/bestdeals/${bestDealId}`, {
      headers: getAuthHeader(getState),
    });
    dispatch(fetchBestDeals());
  } catch (err) {
    dispatch(setError(err.response?.data?.message || "Failed to delete best deal"));
  }
};
