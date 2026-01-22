import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../global/misc/statuses";
import { API } from "../http";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    subtotal: 0,
    status: STATUSES.IDLE,
    error: null,
  },
  reducers: {
    setCart(state, action) {
      state.items = action.payload.items;
      state.subtotal = action.payload.subtotal;
      state.error = null;
    },
    clearCart(state) {
      state.items = [];
      state.subtotal = 0;
      state.status = STATUSES.IDLE;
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

export const { setCart, clearCart, setStatus, setError } =
  cartSlice.actions;

export default cartSlice.reducer;

/* ======================================================
   ======================= THUNKS =======================
   ====================================================== */

/* 🔹 GET MY CART */
export const fetchMyCart = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.get("/user/cart", {
      headers: { Authorization: token },
    });

    dispatch(setCart(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to fetch cart")
    );
  }
};

/* 🔹 ADD TO CART (PRODUCT / BEST DEAL SAFE) */
export const addToCart =
  ({ productId, quantity = 1, bestDealsId = null }) =>
  async (dispatch, getState) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const { token } = getState().auth;

      await API.post(
        "/user/cart",
        {
          productId: Number(productId), // 🔥 MUST be number
          quantity,
          bestDealsId, // can be null
        },
        {
          headers: { Authorization: token },
        }
      );

      dispatch(fetchMyCart());
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Failed to add to cart")
      );
    }
  };

/* 🔹 UPDATE CART ITEM */
export const updateCartItem = (cartItemId, quantity) => async (
  dispatch,
  getState
) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    await API.put(
      `/user/cart/${cartItemId}`,
      { quantity },
      { headers: { Authorization: token } }
    );

    dispatch(fetchMyCart());
  } catch (err) {
    dispatch(setError( err.response?.data?.message || "Failed to update cart"));
  }
};


/* 🔹 DELETE CART ITEM */
export const deleteCartItem = (cartItemId) => async (
  dispatch,
  getState
) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    await API.delete(`/user/cart/${cartItemId}`, {
      headers: { Authorization: token },
    });

    dispatch(fetchMyCart());
  } catch (err) {
    dispatch(setError( err.response?.data?.message || "Failed to delete item"));
  }
};

