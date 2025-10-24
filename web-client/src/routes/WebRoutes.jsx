import { Route, Routes, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/auth/AuthProvider";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import DashboardHome from "../pages/dashboard/DashboardHome";
import Expenses from "../pages/dashboard/Expenses";
import DashboardLayout from "../layouts/DashboardLayout";
// import Loader from "../components/loader/Loader";

export default function WebRoutes() {
  // const { isUserLoggedIn } = useAuth();

  return (
    <Routes>

      {/* Protected Routes */}

      <Route
        path="/login"
        element={
          // <Loader>
            <Login />
          // </Loader>
        }
      ></Route>
      <Route
        path="/signup"
        element={
          // <Loader>
            <Signup />
          // </Loader>
        }
      ></Route>

      <Route
        path="/dashboard"
        element={<DashboardLayout/>}
      >
        <Route index element={<DashboardHome/>}></Route>
        <Route path="expenses" element={<Expenses/>}></Route>
      </Route>

      {/* Public Routes */}
    </Routes>
  );
}
