import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const REASONS = [
  'Full-Stack / Frontend Role',
  'Internship Opportunity',
  'Freelance / Collaboration',
  'General Inquiry',
];

const Contact = () => {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    reason: REASONS[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = (value, field) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    confetti({
      particleCount: 24,
      spread: 50,
      origin: { y: 0.72 },
    });
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry: ${formData.reason}] from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${
        formData.organization || 'Not specified'
      }\nReason: ${formData.reason}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:pansariraju489@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    confetti({
      particleCount: 32,
      spread: 60,
      origin: { y: 0.7 },
    });
  };

  return (
    <section
      id="contact"
      className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-gradient-to-b from-[#DCE8F2] via-[#BFD7EA] to-[#E8EFF5] border-t border-[#D4D2CA] relative overflow-hidden"
    >
      {/* Subtle atmospheric daylight radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.6),transparent_65%)]"
      />

      {/* Centered Floating Dark Card (#0D0D0D) */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl mx-auto bg-[#0D0D0D] text-[#F4F3EE] border border-[#262626] p-6 sm:p-10 lg:p-12 shadow-[0_28px_70px_-15px_rgba(10,10,10,0.45)]"
      >
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#262626]">
          <div className="text-left">
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A8882] block mb-2">
              GOT AN IDEA, ROLE, OR SYSTEM TO BUILD? LET&apos;S CONNECT.
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#F4F3EE] leading-none">
              LET&apos;S TALK
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#141414] border border-[#262626] font-mono text-[10px] font-bold uppercase tracking-widest text-[#F4F3EE] self-start">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>OPEN FOR ROLES</span>
          </div>
        </div>

        {/* Quick-Copy Bar (Email + Phone) */}
        <div className="py-5 border-b border-[#262626] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleCopy('pansariraju489@gmail.com', 'email')}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#141414] border border-[#262626] hover:border-[#F4F3EE] text-xs font-mono text-[#F4F3EE] transition-colors cursor-pointer"
              title="Copy email address"
            >
              <Mail size={13} className="text-[#8A8882]" />
              <span>pansariraju489@gmail.com</span>
              {copiedField === 'email' ? (
                <Check size={13} className="text-emerald-400" />
              ) : (
                <Copy size={13} className="text-[#8A8882]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy('+91 9576207053', 'phone')}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#141414] border border-[#262626] hover:border-[#F4F3EE] text-xs font-mono text-[#F4F3EE] transition-colors cursor-pointer"
              title="Copy phone number"
            >
              <Phone size={13} className="text-[#8A8882]" />
              <span>+91 9576207053</span>
              {copiedField === 'phone' ? (
                <Check size={13} className="text-emerald-400" />
              ) : (
                <Copy size={13} className="text-[#8A8882]" />
              )}
            </button>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-wider text-[#8A8882] text-left sm:text-right">
            {copiedField ? 'COPIED TO CLIPBOARD ✓' : 'CLICK TO COPY DIRECTLY'}
          </span>
        </div>

        {/* Interactive Inquiry Form */}
        <form onSubmit={handleSubmit} className="pt-6 space-y-5 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A8882]">
                NAME *
              </span>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#262626] focus:border-[#F4F3EE] focus:outline-none text-sm text-[#F4F3EE] placeholder-[#5A5852] rounded-none transition-colors"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A8882]">
                EMAIL *
              </span>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="name@domain.com"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#262626] focus:border-[#F4F3EE] focus:outline-none text-sm text-[#F4F3EE] placeholder-[#5A5852] rounded-none transition-colors"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A8882]">
                ORGANIZATION
              </span>
              <input
                type="text"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                placeholder="Company, team, or university"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#262626] focus:border-[#F4F3EE] focus:outline-none text-sm text-[#F4F3EE] placeholder-[#5A5852] rounded-none transition-colors"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A8882]">
                REASON
              </span>
              <select
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#262626] focus:border-[#F4F3EE] focus:outline-none text-sm text-[#F4F3EE] rounded-none transition-colors cursor-pointer"
              >
                {REASONS.map((r) => (
                  <option key={r} value={r} className="bg-[#0D0D0D] text-[#F4F3EE]">
                    {r}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A8882]">
              MESSAGE *
            </span>
            <textarea
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="A few words about the role, project scope, or collaboration..."
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#262626] focus:border-[#F4F3EE] focus:outline-none text-sm text-[#F4F3EE] placeholder-[#5A5852] rounded-none resize-y transition-colors"
            />
          </label>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <motion.button
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F4F3EE] text-[#0D0D0D] hover:bg-[#FFFFFF] font-mono text-xs font-extrabold uppercase tracking-[0.14em] rounded-none transition-colors cursor-pointer"
            >
              <span>Send details</span>
              <ArrowRight size={15} />
            </motion.button>

            <span className="font-mono text-[11px] text-[#8A8882]">
              {submitted
                ? 'Email draft opened in your mail client ✓'
                : 'Your mail app will open with pre-filled details.'}
            </span>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
