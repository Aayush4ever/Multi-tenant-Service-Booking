import { type FormEvent, useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../features/auth/useRedux";
import { doLogin } from "../features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ Redirect based on role after login
  useEffect(() => {
    if (user) {
      if (user.role === "provider") {
        navigate("/provider-dashboard", { replace: true });
      } else if (user.role === "customer") {
        navigate("/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  }, [user, navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    await dispatch(doLogin({ email, password }));
    // No need for manual navigate, useEffect will handle it
  }

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          className="border p-2 w-full"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="border p-2 w-full"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="border p-2 w-full" disabled={loading}>
          {loading ? "..." : "Login"}
        </button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>
      <p className="mt-3 text-sm">
        No account? <Link to="/signup" className="underline">Sign up</Link>
      </p>
    </div>
  );
}