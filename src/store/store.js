import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import adminReducer from "./adminSlice";
import userReducer from "./userSlice";
import productReducer from "./productSlice";
import cartReducer from "./cartSlice";
import brandReducer from "./brandSlice";
import bestDealsReducer from "./bestDealSlice";
import adminProductReducer from "./admin/adminProductSlice";
import adminCategoriesReducer from "./admin/categoriesSlice";
import adminBestDealsReducer from "./admin/adminBestDealsSlice";
import adminDashboardReducer from "./admin/adminDashboardSlice";
import orderReducer from "./orderSlice";

const store = configureStore({
  reducer: {
    auth: authSlice,
    admin: adminReducer,
    user: userReducer,
    product: productReducer,
    cart: cartReducer,
    brand: brandReducer,
    bestDeals: bestDealsReducer,
    adminProducts: adminProductReducer,
    categories: adminCategoriesReducer,
    adminBestDeals: adminBestDealsReducer,
    adminDashboard: adminDashboardReducer,
    order: orderReducer,
  },
});

export default store;
