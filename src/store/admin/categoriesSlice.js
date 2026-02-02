import { createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../../global/misc/statuses";
import { APIAuthenticated } from "../../http";

const categoriesSlice = createSlice({
  name: "categories",
  initialState: {
    categories: [],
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
    setCategories(state, action) {
      state.categories = action.payload;
      state.error = null;
    },
    resetCategoriesState(state) {
      state.status = STATUSES.SUCCESS;
      state.error = null;
    },
  },
});

export const { setStatus, setError, setCategories, resetCategoriesState } =
  categoriesSlice.actions;

export default categoriesSlice.reducer;

// ======================= Async Thunks =======================

// Fetch all categories
export const fetchCategories = () => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;
    const response = await APIAuthenticated.get("/admin/categories", {
      headers: { Authorization: token },
    });
    dispatch(setCategories(response.data.data));
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to fetch categories")
    );
  }
};

// Add a new category
export const addCategory = (categoryName) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;

    await APIAuthenticated.post(
      "/admin/categories",
      { categoryName }, // <-- must be an object
      {
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      }
    );

    dispatch(fetchCategories());
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to add category")
    );
  }
};


// Update a category
export const updateCategory =
  ({ id, categoryName }) =>
  async (dispatch, getState) => {
    dispatch(setStatus(STATUSES.LOADING));
    try {
      const { token } = getState().auth;

      // Send JSON
      await APIAuthenticated.put(
        `/admin/categories/${id}`,
        { categoryName },
        {
          headers: {
            Authorization: token,
            "Content-Type": "application/json",
          },
        }
      );

      dispatch(fetchCategories());
      dispatch(setStatus(STATUSES.SUCCESS));
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Failed to update category")
      );
    }
  };


// Delete a category
export const deleteCategory = (id) => async (dispatch, getState) => {
  dispatch(setStatus(STATUSES.LOADING));
  try {
    const { token } = getState().auth;
    await APIAuthenticated.delete(`/admin/categories/${id}`, {
      headers: { Authorization: token },
    });
    dispatch(fetchCategories());
    dispatch(setStatus(STATUSES.SUCCESS));
  } catch (err) {
    dispatch(
      setError(err.response?.data?.message || "Failed to delete category")
    );
  }
};
 