import React, { useEffect } from "react";
// import WebRoutes from "../routes/WebRoutes";
// import Navbar from "../components/navbar/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import Drawer from "../components/drawer/Drawer";
import Header from "../components/header/Header";
// import { useAuth } from "../context/auth/AuthProvider";

export default function RootLayout({ children }) {
  const location = useLocation();
  // const { isUserLoggedIn, logoutUser, user } = useAuth();
  const navigate = useNavigate();

  const isAuthPage =
    location.pathname.includes("login") || location.pathname.includes("signup");

  useEffect(() => {
    // if (!isUserLoggedIn) {
    //   navigate("/login");
    // }
    // console.log(`rj_ user -- ${JSON.stringify(user)}`);
  }, []);

  if (isAuthPage) {
    return (
      <div className="h-full bg-bg-dark">
        <div className="h-full relative routes-wrapper">{children}</div>

        {/* Footer */}
      </div>
    );
  }

  return (
    <div className="h-full bg-bg-dark">
      <div className="h-full flex flex-col justify-stretch relative routes-wrapper">
        <Header />
        <div className="flex h-full">
        <Drawer />
        {children}
        </div>
      </div>

      {/* Footer */}
    </div>
  );
}
