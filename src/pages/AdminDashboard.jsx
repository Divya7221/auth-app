import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [usersList, setUsersList] = useState([]);

  useEffect(() => {
    const getData = async () => {
      //  Get logged-in user
      const { data: userData } = await supabase.auth.getUser();
      const currentUser = userData?.user;

      if (!currentUser) {
        navigate("/login");
        return;
      }

      //  Get profile (for role check)
      const { data: profileData, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", currentUser.id)
        .single();

      if (error || !profileData) {
        alert("Profile not found!");
        navigate("/dashboard");
        return;
      }

      //  RBAC check
      if (profileData.role !== "admin") {
        alert("Access denied! Admins only.");
        navigate("/dashboard");
        return;
      }

      setUser(currentUser);
      setProfile(profileData);

      //  FETCH ALL USERS FROM PROFILES TABLE
      const { data: allUsers, error: usersError } = await supabase
        .from("profiles")
        .select("*");

      if (usersError) {
        console.log(usersError);
      } else {
        setUsersList(allUsers);
      }
    };

    getData();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div>
      <h1>👑 Admin Dashboard</h1>

      {profile && (
        <>
          <p><strong>Name:</strong> {profile.full_name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Role:</strong> {profile.role}</p>
        </>
      )}

      <hr />

      <h2>📋 All Users</h2>

      {usersList.length === 0 ? (
        <p>No users found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Role</th>
              <th>User ID</th>
            </tr>
          </thead>

          <tbody>
            {usersList.map((u) => (
              <tr key={u.id}>
                <td>{u.full_name}</td>
                <td>{u.role}</td>
                <td>{u.id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <br />

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default AdminDashboard;