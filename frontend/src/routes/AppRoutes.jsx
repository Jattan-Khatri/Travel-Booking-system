import { Routes, Route } from "react-router-dom";
import { APP_ROUTES_NAME } from "../utils/appRoutesNames";
import AccountPage from "../pages/account/AccountPage";
import NotFound from "../pages/NotFound";
import HomePage from "../pages/home/HomePage";
import ProtectedRoute from "./ProtectedRoute";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path={APP_ROUTES_NAME.homePage} element={<HomePage />} />

      <Route path={APP_ROUTES_NAME.accountPage} element={<AccountPage />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
