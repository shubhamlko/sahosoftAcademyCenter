import { Target, Eye, BookOpen, Users, Award } from "lucide-react";
import teamData from "../data/team.json";

const stats = [
  { label: "50+ courses", icon: BookOpen },
  { label: "10k+ students", icon: Users },
  { label: "15+ instructors", icon: Users },
  { label: "5 years", icon: Award },
];

const features = [
  { title: "Practitioner-led", desc: "Instructors who work in the field, not just on camera.", icon: Users },
  { title: "Lifetime access", desc: "Buy once. Revisit material whenever you need a refresher.", icon: Target },
  { title: "Project-based", desc: "Courses built around work you can show in interviews.", icon: BookOpen },
  { title: "Support when stuck", desc: "Q&A and community help when you hit a wall.", icon: Eye },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="page-wrap py-14 sm:py-16 max-w-2xl">
          <h1 className="heading-hero text-2xl sm:text-3xl">About SahoSoft</h1>
          <p className="text-subtle mt-4">
            We build structured courses for developers who want skills that translate to jobs — not vanity metrics or hype.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="page-wrap max-w-2xl">
          <h2 className="heading-section mb-4">Our story</h2>
          <div className="space-y-4 text-subtle">
            <p>
              SahoSoft started in 2019 as a small channel helping developers in India learn React and JavaScript. Today we serve thousands of learners with updated curricula and clear learning paths.
            </p>
            <p>
              We keep prices accessible because we believe good education shouldn&apos;t require a loan. Every course is reviewed for clarity, pacing, and relevance to real hiring bar.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-border bg-card/40">
        <div className="page-wrap grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
          <div className="card p-6">
            <Target className="text-muted mb-3" size={20} strokeWidth={1.5} />
            <h3 className="text-sm font-medium text-fg">Mission</h3>
            <p className="text-[13px] text-muted mt-2 leading-relaxed">
              Make professional tech education practical, affordable, and honest about what it takes to get hired.
            </p>
          </div>
          <div className="card p-6">
            <Eye className="text-muted mb-3" size={20} strokeWidth={1.5} />
            <h3 className="text-sm font-medium text-fg">Vision</h3>
            <p className="text-[13px] text-muted mt-2 leading-relaxed">
              A trusted place where any motivated learner can build a credible portfolio and career in tech.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-border">
        <div className="page-wrap">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl">
            {stats.map(({ label, icon: Icon }) => (
              <div key={label}>
                <Icon className="text-subtle mb-2" size={18} strokeWidth={1.5} />
                <dd className="text-sm font-medium text-fg">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="team" className="section-y border-t border-border bg-card/40">
        <div className="page-wrap">
          <h2 className="heading-section text-lg mb-6">Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {teamData.map(member => (
              <div key={member.id} className="card p-5">
                <img src={member.avatar} alt="" className="w-11 h-11 rounded-md object-cover" />
                <h3 className="text-sm font-medium text-fg mt-4">{member.name}</h3>
                <p className="text-[13px] text-muted">{member.role}</p>
                <p className="text-[13px] text-subtle mt-2 line-clamp-3 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-border">
        <div className="page-wrap">
          <h2 className="heading-section text-lg mb-6">Why learners choose us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ title, desc, icon: Icon }) => (
              <div key={title} className="card p-5">
                <Icon className="text-muted mb-3" size={18} strokeWidth={1.5} />
                <h3 className="text-sm font-medium text-fg">{title}</h3>
                <p className="text-[13px] text-muted mt-1.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
