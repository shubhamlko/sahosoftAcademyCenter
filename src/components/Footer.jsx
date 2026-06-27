import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="page-wrap py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="text-[15px] font-semibold text-fg">
              SahoSoft
            </Link>
            <p className="text-subtle mt-3 max-w-xs">
              Practical, instructor-led courses for developers building real careers in tech.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium text-fg uppercase tracking-wide mb-3">Courses</h4>
            <ul className="space-y-2">
              {["Web Development", "DevOps", "Data Science", "Cloud", "Mobile", "AI & ML"].map(c => (
                <li key={c}>
                  <Link to="/courses" className="text-[13px] text-muted hover:text-fg transition-colors">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium text-fg uppercase tracking-wide mb-3">Company</h4>
            <ul className="space-y-2">
              {[["About", "/about"], ["Contact", "/contact"], ["Team", "/about#team"]].map(([name, path]) => (
                <li key={name}>
                  <Link to={path} className="text-[13px] text-muted hover:text-fg transition-colors">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium text-fg uppercase tracking-wide mb-3">Updates</h4>
            <p className="text-[13px] text-muted mb-3">New courses and offers, occasionally.</p>
            <div className="flex gap-2">
              <input placeholder="Email" className="input flex-1 text-[13px]" />
              <button type="button" className="btn-primary shrink-0">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-[13px] text-subtle">
          <p>© 2024 SahoSoft Tutorial</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-fg transition-colors">Privacy</a>
            <a href="#" className="hover:text-fg transition-colors">Terms</a>
            <a href="#" className="hover:text-fg transition-colors">Refunds</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
