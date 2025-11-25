import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import toast from "react-hot-toast";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      // CREATE USER IN FIREBASE
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // ADD DISPLAY NAME TO USER
      await updateProfile(userCredential.user, {
        displayName: name,
      });

      toast.success("Account created successfully!");
      navigate("/login");
    } catch (error) {
      console.log(error);
      if (error.code === "auth/email-already-in-use") toast.error("Email already registered");
      else if (error.code === "auth/weak-password") toast.error("Password must be 6+ characters");
      else toast.error("Registration failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-6">
      <form
        onSubmit={handleSignup}
        className="bg-zinc-900 p-8 rounded-2xl border border-red-500/40 w-[400px] text-center space-y-4"
      >
        <h1 className="text-3xl font-bold text-red-500 mb-4">Create Account</h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:border-red-500 outline-none"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          {loading ? "Creating..." : "Sign Up"}
        </button>

        <p className="text-gray-400 text-sm">
          Already have an account?{" "}
          <span
            className="text-red-400 underline cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
