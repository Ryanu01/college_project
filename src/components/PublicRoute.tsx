import { Navigate } from "react-router-dom";

export default function PublicRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = localStorage.getItem("username");

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
}