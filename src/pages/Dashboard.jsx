import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const getData = async () => {
      const { data } = await supabase.auth.getUser();
      const currentUser = data?.user;

      if (!currentUser) {
        navigate("/login");
        return;
      }

      setUser(currentUser);

      //  Fetch profile from DB
      const { data: profileData, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", currentUser.id)
        .single();

      if (error) {
        console.log(error);
        return;
      }

      //  RBAC check (correct way)
      if (profileData.role === "admin") {
        navigate("/admin-dashboard");
        return;
      }

      setProfile(profileData);
    };

    getData();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div>
      <h1>👤 User Dashboard</h1>

      {user && profile && (
        <>
          <p>Name: {profile.full_name}</p>
          <p>Email: {user.email}</p>
          <p>Role: {profile.role}</p>
        </>
      )}

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;