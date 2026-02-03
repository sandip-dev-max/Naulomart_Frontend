import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../global/misc/statuses";
import { API } from "../http";
import { clearCart } from "./cartSlice";

const orderSlice = createSlice({
  name: "order",
  initialState: {
    orders: [],
    myOrders: [],
    myProductOrders: [], // ✅ IMPORTANT
    selectedOrder: null,
    status: STATUSES.IDLE,
    error: null,
    successMessage: null,
  },
  reducers: {
    setOrders(state, action) {
      state.orders = action.payload;
      state.error = null;
    },
    setMyOrders(state, action) {
      state.myOrders = action.payload;
      state.error = null;
    },
    setMyProductOrders(state, action) {
      state.myProductOrders = action.payload; // ✅
      state.error = null;
    },
    setSelectedOrder(state, action) {
      state.selectedOrder = action.payload;
      state.error = null;
    },
    clearSelectedOrder(state) {
      state.selectedOrder = null;
    },
    setSuccessMessage(state, action) {
      state.successMessage = action.payload;
      state.error = null;
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
      state.status = STATUSES.ERROR;
    },
    clearOrderState(state) {
      state.status = STATUSES.IDLE;
      state.error = null;
      state.successMessage = null;
      state.selectedOrder = null;
    },
  },
});

export const {
  setOrders,
  setMyOrders,
  setMyProductOrders,
  setSelectedOrder,
  clearSelectedOrder,
  setSuccessMessage,
  setStatus,
  setError,
  clearOrderState,
} = orderSlice.actions;

export default orderSlice.reducer;

export const createOrder = (orderData) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.post("/user/orders", orderData, {
      headers: { Authorization: token },
    });

    dispatch(setSuccessMessage(res.data.message));
    dispatch(setSelectedOrder(res.data.data));
    dispatch(clearCart());
    dispatch(setStatus(STATUSES.SUCCESS));

    return res.data;
  } catch (err) {
    const message = err.response?.data?.message || "Order creation failed";
    dispatch(setError(message));
    throw message;
  }
};

export const fetchMyOrders = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.get("/user/orders/my-orders", {
      headers: { Authorization: token },
    });

    dispatch(setMyOrders(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch  {
    dispatch(setError("Failed to fetch orders"));
  }
};

export const fetchOrdersForMyProducts = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.get("/user/orders/my-product-orders", {
      headers: { Authorization: token },
    });

    dispatch(setMyProductOrders(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(
        err.response?.data?.message || "Failed to fetch product orders"
      )
    );
  }
};

export const fetchOrderById = (id) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.get(`/user/orders/my-orders/${id}`, {
      headers: { Authorization: token },
    });

    dispatch(setSelectedOrder(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch {
    dispatch(setError("Failed to load order"));
  }
};

export const cancelMyOrder = (id) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.put(
      `/user/orders/my-orders/${id}/cancel`,
      {},
      { headers: { Authorization: token } }
    );

    dispatch(setSuccessMessage(res.data.message));
    dispatch(fetchMyOrders());
    dispatch(setStatus(STATUSES.SUCCESS));

    return res.data;
  } catch (err) {
    const message = err.response?.data?.message || "Cancel failed";
    dispatch(setError(message));
    throw new Error(message);
  }
};

export const fetchAllOrders = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.get("/user/orders", {
      headers: { Authorization: token },
    });

    dispatch(setOrders(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch {
    dispatch(setError("Failed to fetch orders"));
  }
};

export const updateOrderStatus = (id, orderStatus) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.put(
      `/user/orders/${id}/status`,
      { orderStatus },
      { headers: { Authorization: token } }
    );

    dispatch(setSuccessMessage(res.data.message));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch {
    dispatch(setError("Failed to update order status"));
  }
};

export const updatePaymentStatus =
  (id, paymentStatus) => async (dispatch, getState) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const { token } = getState().auth;

      const res = await API.put(
        `/user/orders/${id}/payment-status`,
        { paymentStatus },
        { headers: { Authorization: token } }
      );

      dispatch(setSuccessMessage(res.data.message));
      dispatch(setStatus(STATUSES.SUCCESS));

      return res.data; // ✅ IMPORTANT
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to update payment status";
      dispatch(setError(message));
      throw new Error(message);
    }
  };


export const deleteOrder = (id) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    await API.delete(`/user/orders/${id}`, {
      headers: { Authorization: token },
    });

    dispatch(setStatus(STATUSES.SUCCESS));
  } catch {
    dispatch(setError("Failed to delete order"));
  }
};