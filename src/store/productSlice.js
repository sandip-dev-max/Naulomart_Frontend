import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../global/misc/statuses";
import { API } from "../http";

const productSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    selectedProduct: null,
    status: STATUSES.SUCCESS,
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
  },
});

export const {
  setProducts,
  setSelectedProduct,
  setStatus,
  setError,
} = productSlice.actions;

export default productSlice.reducer;


// 🔹 Get all products
export const fetchProducts = () => async (dispatch) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get("/admin/products");
    dispatch(setProducts(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to fetch products")
    );
  }
};

// 🔹 Get product by ID
export const fetchProductById = (id) => async (dispatch) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get(`/admin/products/${id}`);
    dispatch(setSelectedProduct(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to load product")
    );
  }
};

// 🔹 Get products by BRAND
export const fetchProductsByBrand = (brandName) => async (dispatch) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get(`/admin/products/brand/${brandName}`);
    dispatch(setProducts(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(
        err.response?.data?.message || "Failed to fetch products by brand"
      )
    );
  }
};

// 🔹 Get products by CATEGORY
export const fetchProductsByCategory = (categoryName) => async (dispatch) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get(`/admin/products/category/${categoryName}`);
    dispatch(setProducts(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(
        err.response?.data?.message || "Failed to fetch products by category"
      )
    );
  }
};

export const searchProducts = (query) => async (dispatch) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const res = await API.get(`/admin/products/search?q=${query}`);
    dispatch(setProducts(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Search failed")
    );
  }
};


