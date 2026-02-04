// src/components/PrivateAdminRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
}

const PrivateAdminRoute: React.FC<Props> = ({ children }) => {
  // Get the logged-in user from localStorage
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
 console.log("LoggedInUser:", loggedInUser);


  // Check if the user exists and is an admin
  // Let's say you mark admin users with a field: isAdmin: true
  if (!loggedInUser?.isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export default PrivateAdminRoute;
