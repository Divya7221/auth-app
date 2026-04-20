import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, requireAdmin }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const getUserAndRole = async () => {
      const { data } = await supabase.auth.getUser();
      const currentUser = data?.user;

      if (!currentUser) {
        setLoading(false);
        return;
      }

      setUser(currentUser);

      //  Fetch role from profiles table
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", currentUser.id)
        .single();

      setRole(profile?.role);
      setLoading(false);
    };

    getUserAndRole();
  }, []);

  if (loading) return <p>Loading...</p>;

  //  Not logged in
  if (!user) {
    return <Navigate to="/login" />;
  }

  //  Not admin
  if (requireAdmin && role !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  //  Allowed
  return children;
}

export default ProtectedRoute;