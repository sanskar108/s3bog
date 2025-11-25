import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import toast from "react-hot-toast";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter email & password");
      return;
    }

    setLoading(true);

    try {
      // LOGIN REQUEST
      await signInWithEmailAndPassword(auth, email, password);

      toast.success("Login Success 🎉");
      navigate("/buyer"); // redirect to homepage
    } catch (error) {
      console.log(error);

      if (error.code === "auth/user-not-found") toast.error("No account found");
      else if (error.code === "auth/wrong-password") toast.error("Incorrect password");
      else toast.error("Login failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-6">
      <form
        onSubmit={handleLogin}
        className="bg-zinc-900 p-8 rounded-2xl border border-red-500/40 w-[400px] text-center space-y-4"
      >
        <h1 className="text-3xl font-bold text-red-500 mb-4">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-500 text-black py-3 rounded-lg font-bold hover:bg-red-400 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-gray-400 text-sm">
          Don't have an account?{" "}
          <span
            className="text-red-400 underline cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
}
