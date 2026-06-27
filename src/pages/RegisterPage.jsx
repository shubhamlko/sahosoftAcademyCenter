import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword, terms } = form;

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (!terms) {
      toast.error("Please accept the terms");
      return;
    }

    const users = JSON.parse(localStorage.getItem("sahosoft_users") || "[]");
    if (users.find(u => u.email === email)) {
      toast.error("Email already registered");
      return;
    }

    setLoading(true);
    const newUser = { id: Date.now(), name: name.trim(), email, password };
    users.push(newUser);
    localStorage.setItem("sahosoft_users", JSON.stringify(users));

    setTimeout(() => {
      const { password: _, ...userData } = newUser;
      login(userData);
      setLoading(false);
      toast.success("Account created");
      navigate("/");
    }, 500);
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <header className="mb-8">
          <h1 className="heading-page">Create account</h1>
          <p className="text-subtle mt-1">Start learning with a free account.</p>
        </header>

        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <div>
            <label className="label" htmlFor="name">Full name</label>
            <input id="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input id="password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="confirm">Confirm password</label>
            <input id="confirm" type="password" value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} className="input" />
          </div>
          <label className="flex items-start gap-2 text-[13px] text-muted cursor-pointer">
            <input type="checkbox" checked={form.terms} onChange={e => setForm({ ...form, terms: e.target.checked })} className="rounded border-border mt-0.5" />
            I agree to the Terms of Service and Privacy Policy
          </label>
          <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
            {loading ? "Creating…" : "Create account"}
          </button>
        </form>

        <p className="text-center text-[13px] text-muted mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-fg hover:text-primary transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
