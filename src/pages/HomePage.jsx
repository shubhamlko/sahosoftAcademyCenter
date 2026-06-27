import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Cloud,
  Code2,
  Database,
  Play,
  Smartphone,
  Sparkles,
} from "lucide-react";
import CourseCard from "../components/CourseCard";
import ProgressBar from "../components/ProgressBar";
import StarRating from "../components/StarRating";
import { useAuth } from "../context/AuthContext";
import coursesData from "../data/courses.json";
import teamData from "../data/team.json";
import testimonialsData from "../data/testimonials.json";
import toast from "react-hot-toast";

const categories = [
  { name: "Web Development", icon: Code2, query: "Web Development" },
  { name: "DevOps", icon: Database, query: "DevOps" },
  { name: "Data Science", icon: BookOpen, query: "Data Science" },
  { name: "Mobile", icon: Smartphone, query: "Mobile Dev" },
  { name: "Cloud", icon: Cloud, query: "Cloud" },
  { name: "AI / ML", icon: Sparkles, query: "AI/ML" },
];

const companies = ["TCS", "Infosys", "Wipro", "Accenture", "Google", "Microsoft"];

export default function HomePage() {
  const { user, purchasedCourses } = useAuth();
  const navigate = useNavigate();
  const trending = coursesData.slice(0, 6);
  const hotCourses = coursesData.filter(c => c.badge === "Hot");

  return (
    <div>
      <section className="border-b border-border">
        <div className="page-wrap py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[13px] text-muted mb-4">
              Online courses for working developers
            </p>
            <h1 className="heading-hero">
              Learn skills that matter for your next role.
            </h1>
            <p className="text-subtle mt-4 max-w-lg">
              Structured paths in React, JavaScript, cloud, and data — taught by practitioners, not influencers.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/courses" className="btn-primary px-5 py-2.5">
                Browse courses
                <ArrowRight size={16} strokeWidth={1.75} />
              </Link>
              <Link to="/register" className="btn-secondary px-5 py-2.5">
                Create free account
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-14 pt-14 border-t border-border max-w-2xl">
            {[
              ["50+", "Courses"],
              ["10k+", "Students"],
              ["4.8", "Avg. rating"],
              ["Yes", "Certificates"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="text-xl font-semibold text-fg tracking-tight">{value}</dt>
                <dd className="text-[13px] text-muted mt-0.5">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y">
        <div className="page-wrap">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="heading-section text-lg sm:text-xl">Popular right now</h2>
              <p className="text-[13px] text-muted mt-1">Based on enrollments this month</p>
            </div>
            <Link to="/courses" className="text-[13px] text-muted hover:text-fg flex items-center gap-1 shrink-0 transition-colors">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {trending.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {hotCourses.length > 0 && (
        <section className="section-y border-t border-border bg-card/40">
          <div className="page-wrap">
            <h2 className="heading-section text-lg sm:text-xl mb-1">Trending this week</h2>
            <p className="text-[13px] text-muted mb-8">Courses with the most new sign-ups</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {hotCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-y border-t border-border">
        <div className="page-wrap">
          <h2 className="heading-section text-lg sm:text-xl mb-6">Browse by topic</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map(({ name, icon: Icon, query }) => (
              <button
                key={name}
                type="button"
                onClick={() => navigate(`/courses?category=${encodeURIComponent(query)}`)}
                className="card-interactive p-4 text-left"
              >
                <Icon size={18} strokeWidth={1.5} className="text-muted mb-3" />
                <span className="text-[13px] font-medium text-fg">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {user && purchasedCourses.length > 0 && (
        <section className="section-y border-t border-border bg-card/40">
          <div className="page-wrap">
            <h2 className="heading-section text-lg sm:text-xl mb-6">Continue learning</h2>
            <div className="space-y-3 max-w-2xl">
              {purchasedCourses.slice(0, 3).map(course => (
                <div key={course.id} className="card p-4 flex gap-4">
                  <img src={course.thumbnail} alt="" className="w-20 h-14 object-cover rounded-md shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[13px] font-medium text-fg line-clamp-1">{course.title}</h3>
                    <ProgressBar progress={course.progress || 0} className="mt-2.5" />
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-2xs text-muted">{course.progress || 0}% complete</span>
                      <button
                        type="button"
                        onClick={() => toast.success("Opening lesson...")}
                        className="text-2xs font-medium text-primary hover:text-primary-hover flex items-center gap-1"
                      >
                        <Play size={11} />
                        {course.progress > 0 ? "Resume" : "Start"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="team" className="section-y border-t border-border">
        <div className="page-wrap">
          <div className="mb-8 max-w-lg">
            <h2 className="heading-section text-lg sm:text-xl">Instructors</h2>
            <p className="text-[13px] text-muted mt-1">People who teach what they ship in production.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {teamData.map(member => (
              <div key={member.id} className="card p-5">
                <img src={member.avatar} alt="" className="w-12 h-12 rounded-md object-cover" />
                <h3 className="text-sm font-medium text-fg mt-4">{member.name}</h3>
                <p className="text-[13px] text-muted mt-0.5">{member.role}</p>
                <p className="text-[13px] text-subtle mt-2 line-clamp-3 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section-y border-t border-border bg-card/40">
        <div className="page-wrap">
          <h2 className="heading-section text-lg sm:text-xl mb-8">From students</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {testimonialsData.map(t => (
              <blockquote key={t.id} className="card p-5">
                <StarRating rating={t.rating} size={12} />
                <p className="text-[13px] text-muted mt-3 leading-relaxed">&ldquo;{t.comment}&rdquo;</p>
                <footer className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
                  <img src={t.avatar} alt="" className="w-8 h-8 rounded-md object-cover" />
                  <div>
                    <cite className="text-[13px] font-medium text-fg not-italic">{t.name}</cite>
                    <p className="text-2xs text-subtle">{t.location} · {t.course}</p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 border-t border-border">
        <div className="page-wrap">
          <p className="text-2xs text-subtle uppercase tracking-wide mb-5">Students work at</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {companies.map(name => (
              <span key={name} className="text-sm text-muted font-medium">{name}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
