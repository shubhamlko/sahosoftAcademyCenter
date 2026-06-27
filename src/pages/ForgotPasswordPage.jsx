import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <header className="mb-8">
          <h1 className="heading-page">Reset password</h1>
          <p className="text-subtle mt-1">We&apos;ll email you a link if this address is registered.</p>
        </header>

        {submitted ? (
          <div className="card p-6">
            <p className="text-sm font-medium text-fg">Check your inbox</p>
            <p className="text-[13px] text-muted mt-2 leading-relaxed">
              If this email is registered, a reset link will be sent shortly.
            </p>
            <Link to="/login" className="inline-block text-[13px] text-primary mt-4 hover:text-primary-hover">
              Back to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card p-6 space-y-4">
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="input"
              />
            </div>
            <button type="submit" className="btn-primary w-full py-2.5">Send reset link</button>
            <Link to="/login" className="block text-center text-[13px] text-muted hover:text-fg transition-colors">
              Back to sign in
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}
