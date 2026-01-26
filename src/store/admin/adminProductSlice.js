import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../../global/misc/statuses";
import { APIAuthenticated } from "../../http";

const adminProductSlice = createSlice({
  name: "adminProducts",
  initialState: {
    products: [],
    status: STATUSES.SUCCESS,
    error: null,
  },
  reducers: {
    setStatus(state, action) {
      state.status = action.payload;
    },
    setError(state, action) {
      state.status = STATUSES.ERROR;
      state.error = action.payload;
    },
    setMyProducts(state, action) {
      state.products = action.payload;
      state.error = null;
    },
    resetAdminProductState(state) {
      state.status = STATUSES.SUCCESS;
      state.error = null;
    },
  },
});

export const { setStatus, setError, setMyProducts, resetAdminProductState } =
  adminProductSlice.actions;

export default adminProductSlice.reducer;

export const fetchMyProducts = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;
    const response = await APIAuthenticated.get("/admin/products/my-products", {
      headers: { Authorization: token },
    });
    dispatch(setMyProducts(response.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to fetch products"),
    );
  }
};

export const addProduct = (formData) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;
    await APIAuthenticated.post("/admin/products", formData, {
      headers: { Authorization: token },
      transformRequest: (data, headers) => {
        delete headers["Content-Type"];
        return data;
      },
    });
    dispatch(setStatus(STATUSES.SUCCESS));
    dispatch(fetchMyProducts());
  } catch (err) {
    dispatch(setError(err.response?.data?.message || "Failed to add product"));
  }
};

export const updateProduct =
  ({ id, data }) =>
  async (dispatch, getState) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const { token } = getState().auth;

      await APIAuthenticated.put(`/admin/products/${id}`, data, {
        headers: {
          Authorization: token,
          // IMPORTANT: Do NOT set Content-Type header here! Let browser handle it.
        },
        transformRequest: (data, headers) => {
          // Delete content-type to allow multipart/form-data boundary set by browser
          delete headers["Content-Type"];
          return data;
        },
      });

      dispatch(setStatus(STATUSES.SUCCESS));
      dispatch(fetchMyProducts());
    } catch (err) {
      dispatch(setError(err.response?.data?.message || "Update failed"));
    }
  };

export const deleteProduct = (id) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;
    await APIAuthenticated.delete(`/admin/products/${id}`, {
      headers: { Authorization: token },
    });
    dispatch(setStatus(STATUSES.SUCCESS));
    dispatch(fetchMyProducts());
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to delete product"),
    );
  }
};
