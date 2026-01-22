import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../global/misc/statuses";
import { API } from "../http";

const brandSlice = createSlice({
  name: "brand",
  initialState: {
    brands: [],
    status: STATUSES.SUCCESS,
    error: null,
  },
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

/* ================= THUNK ================= */

export const fetchBrands = () => async (dispatch) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get("/admin/brands");
    dispatch(setBrands(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to fetch brands")
    );
  }
};
