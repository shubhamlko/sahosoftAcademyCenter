import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);
    const users = JSON.parse(localStorage.getItem("sahosoft_users") || "[]");
    const user = users.find(u => u.email === form.email && u.password === form.password);

    setTimeout(() => {
      setLoading(false);
      if (user) {
        const { password, ...userData } = user;
        login(userData);
        toast.success(`Welcome back, ${userData.name.split(" ")[0]}`);
        navigate(redirect);
      } else {
        toast.error("Invalid email or password");
      }
    }, 500);
  };

  const handleSocial = () => toast("Coming soon");

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <header className="mb-8">
          <h1 className="heading-page">Sign in</h1>
          <p className="text-subtle mt-1">Access your courses and account.</p>
        </header>

        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className="input"
              placeholder="you@company.com"
              autoComplete="email"
            />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              className="input"
              autoComplete="current-password"
            />
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <label className="flex items-center gap-2 text-muted cursor-pointer">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={e => setForm({ ...form, remember: e.target.checked })}
                className="rounded border-border"
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-muted hover:text-fg transition-colors">
              Forgot password?
            </Link>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
            {loading ? "Signing in…" : "Sign in"}
          </button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
            <p className="relative text-center text-2xs text-subtle bg-card px-2 mx-auto w-fit">or</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={handleSocial} className="btn-secondary py-2 text-[13px]">GitHub</button>
            <button type="button" onClick={handleSocial} className="btn-secondary py-2 text-[13px]">Google</button>
          </div>
        </form>

        <p className="text-center text-[13px] text-muted mt-6">
          No account?{" "}
          <Link to="/register" className="text-fg hover:text-primary transition-colors">Create one</Link>
        </p>
      </div>
    </div>
  );
}
