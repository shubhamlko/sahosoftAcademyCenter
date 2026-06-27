import { useState } from "react";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      toast.error("Please fill all fields");
      return;
    }
    toast.success("Message sent. We'll reply within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="page-wrap py-10 sm:py-12">
      <header className="mb-10 max-w-lg">
        <h1 className="heading-page">Contact</h1>
        <p className="text-subtle mt-1">Questions about courses, billing, or partnerships.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 max-w-4xl">
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <div>
            <label className="label" htmlFor="name">Name</label>
            <input id="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="subject">Subject</label>
            <input id="subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="message">Message</label>
            <textarea
              id="message"
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              rows={5}
              className="input resize-none"
            />
          </div>
          <button type="submit" className="btn-primary">
            <Send size={16} strokeWidth={1.75} /> Send message
          </button>
        </form>

        <div className="space-y-4">
          {[
            { icon: MapPin, title: "Office", value: "Plot 42, Patia, Bhubaneswar, Odisha 751024" },
            { icon: Phone, title: "Phone", value: "+91 98765 43210" },
            { icon: Mail, title: "Email", value: "hello@sahosoft.com" },
          ].map(({ icon: Icon, title, value }) => (
            <div key={title} className="card p-4 flex gap-3">
              <Icon className="text-muted shrink-0 mt-0.5" size={18} strokeWidth={1.5} />
              <div>
                <p className="text-xs font-medium text-fg uppercase tracking-wide">{title}</p>
                <p className="text-[13px] text-muted mt-1">{value}</p>
              </div>
            </div>
          ))}
          <div className="card h-48 flex items-center justify-center text-[13px] text-subtle">
            <MapPin size={16} className="mr-2" strokeWidth={1.5} />
            Map placeholder — Bhubaneswar
          </div>
        </div>
      </div>
    </div>
  );
}
