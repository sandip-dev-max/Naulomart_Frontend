import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../global/misc/statuses";
import { API } from "../http";

// Initial state
const initialState = {
  brands: [],
  status: STATUSES.IDLE,
  error: null,
};

const brandSlice = createSlice({
  name: "brand",
  initialState,
  reducers: {
    setBrands(state, action) {
      state.brands = action.payload;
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

export const { setBrands, setStatus, setError } = brandSlice.actions;
export default brandSlice.reducer;

/* ================= ASYNC THUNKS ================= */

// Helper to get token from state
const getToken = (getState) => getState().auth.token || "";

// Fetch all brands
export const fetchBrands = () => async (dispatch) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get("/admin/brands");
    dispatch(setBrands(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || "Failed to fetch brands"));
  }
};

// Add a new brand
export const addBrand = (formData) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const token = getToken(getState);
    await API.post("/admin/brands", formData, {
      headers: {
        Authorization: token, // no 'Bearer' prefix
        "Content-Type": "multipart/form-data",
      },
    });
    dispatch(fetchBrands());
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || "Failed to add brand"));
  }
};

// Update existing brand by ID
export const updateBrand =
  ({ id, formData }) =>
  async (dispatch, getState) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const token = getToken(getState);
      await API.put(`/admin/brands/${id}`, formData, {
        headers: {
          Authorization: token, // no 'Bearer' prefix
          "Content-Type": "multipart/form-data",
        },
      });
      dispatch(fetchBrands());
      dispatch(setStatus(STATUSES.SUCCESS));
    } catch (err) {
      dispatch(setError(err.response?.data?.message || "Failed to update brand"));
    }
  };

// Delete brand by ID
export const deleteBrand = (id) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const token = getToken(getState);
    await API.delete(`/admin/brands/${id}`, {
      headers: {
        Authorization: token, // no 'Bearer' prefix
      },
    });
    dispatch(fetchBrands());
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(setError(err.response?.data?.message || "Failed to delete brand"));
  }
};
