import { useState } from "react";
import { BookOpen, Award, User, History, Play, Download, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ProgressBar from "../components/ProgressBar";
import toast from "react-hot-toast";

const tabs = [
  { id: "learning", label: "Learning", icon: BookOpen },
  { id: "history", label: "History", icon: History },
  { id: "profile", label: "Profile", icon: User },
  { id: "certificates", label: "Certificates", icon: Award },
];

export default function DashboardPage() {
  const { user, purchasedCourses, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState("learning");
  const [profileForm, setProfileForm] = useState({ name: user?.name || "", email: user?.email || "" });

  const certificates = purchasedCourses.filter(c => c.progress === 100);

  const allHistory = purchasedCourses.flatMap(course =>
    (course.watchHistory || []).map(h => ({ ...h, courseTitle: course.title }))
  );

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile(profileForm);
    toast.success("Profile updated");
  };

  return (
    <div className="page-wrap py-10 sm:py-12">
      <header className="mb-8">
        <h1 className="heading-page">Account</h1>
        <p className="text-subtle mt-1">Hi, {user?.name?.split(" ")[0]}</p>
      </header>

      <div className="flex gap-1 border-b border-border mb-8 overflow-x-auto">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${
              activeTab === id
                ? "border-primary text-fg"
                : "border-transparent text-muted hover:text-fg"
            }`}
          >
            <Icon size={15} strokeWidth={1.75} />
            {label}
          </button>
        ))}
      </div>

      {activeTab === "learning" && (
        <>
          {purchasedCourses.length === 0 ? (
            <div className="card py-12 text-center max-w-md">
              <BookOpen className="mx-auto text-subtle mb-3" size={28} strokeWidth={1.25} />
              <p className="text-sm font-medium text-fg">No courses yet</p>
              <p className="text-[13px] text-muted mt-1">Your purchased courses appear here.</p>
              <a href="/courses" className="btn-primary mt-4 inline-flex text-[13px]">Browse courses</a>
            </div>
          ) : (
            <div className="space-y-3 max-w-2xl">
              {purchasedCourses.map(course => (
                <div key={course.id} className="card p-4 flex gap-4">
                  <img src={course.thumbnail} alt="" className="w-24 h-14 object-cover rounded-md shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-fg line-clamp-2">{course.title}</h3>
                    <ProgressBar progress={course.progress || 0} className="mt-2.5" />
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-2xs text-muted">{course.progress || 0}%</span>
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
          )}
        </>
      )}

      {activeTab === "history" && (
        <>
          {allHistory.length === 0 ? (
            <div className="card py-12 text-center max-w-md">
              <History className="mx-auto text-subtle mb-3" size={28} strokeWidth={1.25} />
              <p className="text-sm font-medium text-fg">No history</p>
              <p className="text-[13px] text-muted mt-1">Lessons you watch will show up here.</p>
            </div>
          ) : (
            <ul className="card divide-y divide-border max-w-2xl">
              {allHistory.map((item, i) => (
                <li key={i} className="flex justify-between gap-4 px-4 py-3 text-[13px]">
                  <div>
                    <p className="text-fg">{item.lesson || "Lesson"}</p>
                    <p className="text-muted">{item.courseTitle}</p>
                  </div>
                  <span className="text-subtle shrink-0">{item.watchedAt || "Recent"}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {activeTab === "profile" && (
        <form onSubmit={handleSaveProfile} className="card p-6 max-w-md space-y-4">
          <div className="flex items-center gap-3 pb-4 border-b border-border">
            <span className="w-10 h-10 rounded-md bg-card-hover border border-border flex items-center justify-center text-sm font-medium text-muted">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="text-sm font-medium text-fg">{user?.name}</p>
              <p className="text-[13px] text-muted">{user?.email}</p>
            </div>
          </div>
          <div>
            <label className="label" htmlFor="name">Name</label>
            <input id="name" value={profileForm.name} onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" value={profileForm.email} onChange={e => setProfileForm({ ...profileForm, email: e.target.value })} className="input" />
          </div>
          <button type="submit" className="btn-primary">
            <Save size={16} strokeWidth={1.75} /> Save
          </button>
        </form>
      )}

      {activeTab === "certificates" && (
        <>
          {certificates.length === 0 ? (
            <div className="card py-12 text-center max-w-md">
              <Award className="mx-auto text-subtle mb-3" size={28} strokeWidth={1.25} />
              <p className="text-sm font-medium text-fg">No certificates</p>
              <p className="text-[13px] text-muted mt-1">Complete a course to earn one.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
              {certificates.map(course => (
                <div key={course.id} className="card p-5">
                  <Award className="text-muted mb-3" size={24} strokeWidth={1.25} />
                  <h3 className="text-sm font-medium text-fg">{course.title}</h3>
                  <p className="text-2xs text-subtle mt-1">
                    {new Date(course.purchasedAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                  </p>
                  <button
                    type="button"
                    onClick={() => toast.success("Certificate downloaded")}
                    className="btn-secondary mt-4 text-[13px] py-1.5"
                  >
                    <Download size={14} strokeWidth={1.75} /> Download
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
