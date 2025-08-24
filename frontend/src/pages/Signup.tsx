import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import Spinner from "../components/Spinner";
import { toast } from "react-toastify";
import { useAppDispatch } from "../features/auth/useRedux";
import { doSignup } from "../features/auth/authSlice";

export default function Signup() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "provider">("customer");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      const res = await dispatch(doSignup({ name, email, password, role }));
      if (res.type.endsWith("fulfilled")) {
        toast.success("Account created 🎉");
        navigate("/dashboard");
      } else {
        toast.error((res.payload as any)?.message || "Signup failed");
      }
    } catch (err) {
      toast.error("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create an Account">
      <form onSubmit={onSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm text-gray-600">Full name</span>
          <input
            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="text-sm text-gray-600">Email</span>
          <input
            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="you@example.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="text-sm text-gray-600">Password</span>
          <input
            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="At least 6 characters"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="text-sm text-gray-600">Role</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as any)}
            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            <option value="customer">Customer</option>
            <option value="provider">Provider</option>
          </select>
        </label>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-60"
          disabled={loading}
        >
          {loading ? <Spinner /> : "Create account"}
        </button>

        <div className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <button type="button" onClick={() => navigate("/login")} className="text-indigo-600 hover:underline">
            Login
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}