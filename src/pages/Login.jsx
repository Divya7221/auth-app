import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });

      if (error) {
        alert("Error: " + error.message);
        return;
      }

      const user = data?.user;

      if (!user) {
        alert("Login failed");
        return;
      }

      //  OTP CHECK
      if (!user.email_confirmed_at) {
        alert("Please verify your email first!");
        await supabase.auth.signOut();
        return;
      }

      //  CHECK PROFILE EXISTS
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      //  IF NOT EXISTS → INSERT
      if (profileError || !profile) {
        console.log("Creating profile...");

        const { error: insertError } = await supabase
          .from("profiles")
          .insert([
            {
              id: user.id,
              full_name: user.user_metadata?.name || "No Name",
              role: "user",
            },
          ]);

        if (insertError) {
          alert("Profile error: " + insertError.message);
          return;
        }
      }

      //  FETCH ROLE FROM PROFILES TABLE
      const { data: finalProfile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      const role = finalProfile?.role || "user";

      alert("Login successful!");

      if (role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      <br /><br />

      <button onClick={() => navigate("/signup")}>
        New user? Signup
      </button>
    </div>
  );
}

export default Login;