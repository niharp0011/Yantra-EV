import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown, Globe, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const INQUIRIES_KEY = 'yantrashree_inquiries_v1';

const SERVICE_TAGS = [
  'E-Commerce Websites',
  'Custom Web Apps',
  'UI/UX Design',
  'Desktop & Mobile Apps',
];

const FAQS = [
  {
    q: 'Can Yantrashri Technologies build a custom store like this for my brand?',
    a: 'Yes. We design and engineer bespoke e-commerce storefronts, EV showcases, SaaS dashboards, and full-stack web or desktop applications tailored to your brand identity.',
  },
  {
    q: 'Are the prices and bookings on this EV website real?',
    a: 'No — this VOLT website is a frontend UI/UX concept and interactive demo preview. All prices, orders, and test-ride bookings are simulated locally in your browser.',
  },
  {
    q: 'How do I start a project with Yantrashri Technologies?',
    a: 'Send your project requirements using the inquiry form on this page or visit our official website at yantrashri.vercel.app.',
  },
];

export default function ContactPage() {
  const { showToast } = useStore();
  const [openIdx, setOpenIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('E-Commerce Websites');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please share a brief description of your project (at least 10 characters).');
      return;
    }

    setError('');
    try {
      const existing = JSON.parse(localStorage.getItem(INQUIRIES_KEY) || '[]');
      existing.unshift({
        id: `INQ-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        projectType,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(INQUIRIES_KEY, JSON.stringify(existing));
    } catch {
      // ignore storage quota errors
    }

    setSubmitted(true);
    showToast('Inquiry saved! Thank you for contacting Yantrashri Technologies.', 'success');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-10 border-b border-[#EBE4D9] pb-7">
        <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
          Custom Web &amp; App Studio
        </span>
        <h1 className="mt-1.5 font-display text-[28px] sm:text-[38px] font-extrabold leading-[1.1] text-[#1C1A17]">
          Build Your Own Website with Yantrashri Technologies
        </h1>
        <p className="mt-3 max-w-[660px] text-[15px] leading-relaxed text-[#5C5750]">
          Interested in a similar EV showcase, e-commerce store, or custom web/app solution? Get in touch with
          Yantrashri Technologies.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Inquiry Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-[18px] font-extrabold uppercase text-[#1C1A17]">
              Project Inquiry Form
            </h2>

            {submitted && (
              <div className="flex items-start gap-2.5 rounded-[4px] border border-[#9E6B40]/50 bg-[#F3EFE7] px-4 py-3 text-[13px] text-[#1C1A17]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9E6B40]" />
                <span>
                  Demo confirmation: your inquiry has been saved locally in your browser. To reach us live, visit{' '}
                  <a
                    href="https://yantrashri.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline text-[#9E6B40]"
                  >
                    yantrashri.vercel.app
                  </a>
                  .
                </span>
              </div>
            )}

            {error && (
              <div className="rounded-[4px] border border-red-300 bg-red-50 px-4 py-2.5 text-[13px] text-red-800">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[12px] font-semibold text-[#1C1A17]">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="h-11 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-3.5 text-[14px]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-semibold text-[#1C1A17]">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-11 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-3.5 text-[14px]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-[#1C1A17]">Service Needed</label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="h-11 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[14px]"
              >
                {SERVICE_TAGS.map((tag) => (
                  <option key={tag} value={tag}>{tag}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-[#1C1A17]">Project Details</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your website, timeline, and goals..."
                className="w-full rounded-[3px] border border-[#D6CFC3] bg-white p-3.5 text-[14px]"
              />
            </div>

            <button
              type="submit"
              className="h-12 w-full rounded-[3px] bg-[#9E6B40] font-display text-[12px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732]"
            >
              Submit Inquiry
            </button>
          </form>
        </div>

        {/* Right: Dark Slate Agency Contact Card + FAQs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[6px] border border-[#2D353C] bg-[#1E2429] p-6 sm:p-7 text-[#F4F3EF] shadow-[0_20px_45px_rgba(20,24,28,0.18)]">
            <span className="font-display text-[10px] font-bold tracking-[0.16em] uppercase text-[#E2B78E]">
              Creator &amp; Engineering Partner
            </span>
            <h2 className="mt-2 font-display text-[24px] font-extrabold text-white">
              Yantrashri Technologies
            </h2>

            <div className="mt-5 space-y-3 text-[13px] text-[#C2C9D0]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E6B40]" />
                <span>Ahmedabad, Gujarat, India</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#9E6B40]" />
                <span>https://yantrashri.vercel.app</span>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2.5 font-display text-[10px] font-bold tracking-[0.12em] uppercase text-[#9AA4AE]">
                Services
              </div>
              <div className="flex flex-wrap gap-2">
                {SERVICE_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[3px] border border-white/15 bg-white/8 px-2.5 py-1 text-[11px] font-medium text-[#F4F3EF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="https://yantrashri.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex h-11 w-full items-center justify-center gap-2 rounded-[3px] bg-[#9E6B40] font-display text-[11px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732]"
            >
              Visit Official Website <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* FAQs */}
          <div className="divide-y divide-[#D6CFC3] rounded-[6px] border border-[#D6CFC3] bg-white">
            {FAQS.map((item, idx) => {
              const open = openIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-[12px] font-bold text-[#1C1A17] hover:bg-[#F3EFE7]/50"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && (
                    <div className="px-5 pb-4 text-[12px] leading-relaxed text-[#5C5750]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
