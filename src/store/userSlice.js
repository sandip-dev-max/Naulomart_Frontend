import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../global/misc/statuses";
import { API } from "../http";

const userSlice = createSlice({
  name: "user",
  initialState: {
    profile: null,
    status: STATUSES.SUCCESS,
    error: null,
  },
  reducers: {
    setProfile(state, action) {
      state.profile = action.payload;
      state.error = null;
    },
    clearProfile(state) {
      state.profile = null;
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
  setProfile,
  clearProfile,
  setStatus,
  setError,
} = userSlice.actions;

export default userSlice.reducer;

/* ===================== THUNKS ===================== */

/* 🔹 Fetch logged-in user profile */
export const fetchMyProfile = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    const res = await API.get("/auth/me", {
      headers: { Authorization: token },
    });

    dispatch(setProfile(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to load profile")
    );
  }
};


/* 🔹 Update logged-in user (IMAGE + DATA) */
export const updateMyProfile = (data) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token, data: authUser } = getState().auth;

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    const res = await API.patch(
      `/auth/user/${authUser.id}`,
      formData,
      {
        headers: {
          Authorization: token,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    dispatch(setProfile(res.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Update failed")
    );
  }
};
