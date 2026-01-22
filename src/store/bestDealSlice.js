import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../global/misc/statuses";
import { API } from "../http";

const bestDealSlice = createSlice({
  name: "bestDeals",
  initialState: {
    products: [],
    selectedProduct: null,
    status: STATUSES.IDLE,
    error: null,
  },
  reducers: {
    setProducts(state, action) {
      state.products = action.payload;
      state.error = null;
    },

    setSelectedProduct(state, action) {
      state.selectedProduct = action.payload;
      state.error = null;
    },

    setStatus(state, action) {
      state.status = action.payload;
    },

    setError(state, action) {
      state.error = action.payload;
      state.status = STATUSES.ERROR;
    },

    clearBestDeals(state) {
      state.products = [];
      state.selectedProduct = null;
      state.status = STATUSES.IDLE;
      state.error = null;
    },
  },
});

export const {
  setProducts,
  setSelectedProduct,
  setStatus,
  setError,
  clearBestDeals,
} = bestDealSlice.actions;

export default bestDealSlice.reducer;

/* =================================================
   ===================== THUNKS =====================
   ================================================= */

/* 🔹 Get ALL Best Deals */
export const fetchBestDeals = () => async (dispatch) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get("/admin/bestdeals");
    dispatch(setProducts(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(
        err.response?.data?.message || "Failed to fetch best deals"
      )
    );
  }
};

/* 🔹 Get Best Deal by ID */
export const fetchBestDealById = (id) => async (dispatch) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get(`/admin/bestdeals/${id}`);
    dispatch(setSelectedProduct(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(
        err.response?.data?.message || "Failed to fetch best deal"
      )
    );
  }
};

/* 🔹 Get Best Deals by BRAND */
export const fetchBestDealsByBrand = (brandName) => async (
  dispatch
) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get(
      `/admin/bestdeals/brand/${brandName}`
    );
    dispatch(setProducts(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(
        err.response?.data?.message ||
          "Failed to fetch best deals by brand"
      )
    );
  }
};

/* 🔹 Get Best Deals by CATEGORY */
export const fetchBestDealsByCategory = (categoryName) => async (
  dispatch
) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get(
      `/admin/bestdeals/category/${categoryName}`
    );
    dispatch(setProducts(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(
        err.response?.data?.message ||
          "Failed to fetch best deals by category"
      )
    );
  }
};
