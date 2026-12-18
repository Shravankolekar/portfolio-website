import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PROFILE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    type: 'idle', // 'idle' | 'loading' | 'success' | 'error'
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoHref = () => {
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus({
        type: 'error',
        message: 'Please fill in all fields before sending your message.',
        showMailto: false,
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
        showMailto: false,
      });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    setStatus({ type: 'loading', message: 'Sending your message...', showMailto: false });

    // 1. Primary path: EmailJS when environment variables are configured
    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: name,
            from_email: email,
            reply_to: email,
            subject,
            message,
            to_name: PROFILE.name,
            to_email: PROFILE.email,
          },
          { publicKey }
        );

        setStatus({
          type: 'success',
          message: `Thank you, ${name}! Your message has been sent to ${PROFILE.email}. I will get back to you soon.`,
          showMailto: false,
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      } catch (error) {
        console.error('EmailJS submission failed, trying fallback:', error);
      }
    }

    // 2. Web3Forms path when VITE_WEB3FORMS_ACCESS_KEY is configured in .env / secrets
    if (web3formsKey) {
      try {
        const payload = new FormData();
        payload.append('access_key', web3formsKey);
        payload.append('name', name);
        payload.append('email', email);
        payload.append('subject', `Portfolio Message: ${subject}`);
        payload.append('message', message);
        payload.append('from_name', 'Shravan Kolekar Portfolio');
        payload.append('replyto', email);

        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: payload,
        });

        const w3fData = await res.json().catch(() => ({}));
        if (res.ok && w3fData.success) {
          setStatus({
            type: 'success',
            message: `Thank you, ${name}! Your message has been sent to ${PROFILE.email}. I will get back to you soon.`,
            showMailto: false,
          });
          setFormData({ name: '', email: '', subject: '', message: '' });
          return;
        }

        setStatus({
          type: 'error',
          message: w3fData.message || `Unable to deliver via Web3Forms right now. Click below to email ${PROFILE.email} directly.`,
          showMailto: true,
        });
        return;
      } catch (error) {
        console.error('Web3Forms submission failed, trying FormSubmit fallback:', error);
      }
    }

    // Zero-config direct email notification path via FormSubmit AJAX API (no private credentials in code)
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: `Portfolio Message: ${subject}`,
          _template: 'table',
          message,
        }),
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess = response.ok && (data.success === true || data.success === 'true');

      if (isSuccess) {
        setStatus({
          type: 'success',
          message: `Thank you, ${name}! Your message has been delivered to ${PROFILE.email}. I will get back to you soon.`,
          showMailto: false,
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      }

      if (typeof data.message === 'string' && data.message.toLowerCase().includes('activat')) {
        setStatus({
          type: 'error',
          message: `One-time activation needed: FormSubmit sent an activation email to ${PROFILE.email}. Please open your inbox (or Spam), click "Activate Form", and then resend. You can also send directly via your email app below.`,
          showMailto: true,
        });
        return;
      }

      throw new Error(data.message || 'Submission rejected');
    } catch (error) {
      console.error('Direct form delivery failed:', error);
      setStatus({
        type: 'error',
        message: `Unable to deliver automatically right now. Click below to send your message directly to ${PROFILE.email} via your email app.`,
        showMailto: true,
      });
    }
  };

  return (
    <section id="contact" className="section-padding">
      <SectionHeader
        badge="Get In Touch"
        title="Let's Work Together"
        subtitle="Have a project, job opportunity, or collaboration in mind? Feel free to contact me."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Contact Info Panel */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 glass-card p-5 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              Contact Information
            </h3>
            <p className="text-sm text-slate-400 mb-7 leading-relaxed">
              Open to full-time Python / Frappe / ERPNext roles, backend engineering opportunities, and freelance collaborations.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/75 border border-white/10">
                <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-400/25 flex items-center justify-center text-blue-300 shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Name
                  </span>
                  <span className="text-sm font-semibold text-white">{PROFILE.name}</span>
                </div>
              </div>

              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/75 border border-white/10 hover:border-cyan-400/45 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Email
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors break-all">
                    {PROFILE.email}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/75 border border-white/10 hover:border-purple-400/45 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Phone
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                    {PROFILE.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/75 border border-white/10">
                <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Location
                  </span>
                  <span className="text-sm font-semibold text-white">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Social Profiles
            </span>
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-all"
              >
                <FaGithub className="w-5 h-5" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-blue-400 hover:border-blue-400/50 transition-all"
              >
                <FaLinkedinIn className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Form Panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 glass-card p-5 sm:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-200 mb-2">
                  Full Name <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-2">
                  Email Address <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-slate-200 mb-2">
                Subject <span className="text-cyan-400">*</span>
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Job opportunity, ERPNext project, or collaboration"
                className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-200 mb-2">
                Message <span className="text-cyan-400">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all resize-y"
              />
            </div>

            {status.type !== 'idle' && (
              <div
                role="alert"
                className={`flex items-start gap-3 p-4 rounded-xl text-sm border ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-300'
                    : status.type === 'error'
                      ? 'bg-rose-500/10 border-rose-400/35 text-rose-300'
                      : 'bg-cyan-500/10 border-cyan-400/35 text-cyan-300'
                }`}
              >
                {status.type === 'success' && <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />}
                {status.type === 'error' && <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />}
                {status.type === 'loading' && <Loader2 className="w-5 h-5 shrink-0 mt-0.5 animate-spin" />}
                <div className="space-y-2.5">
                  <span>{status.message}</span>
                  {status.showMailto && (
                    <div>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send via Email App</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'loading'}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:from-blue-500 hover:via-cyan-400 hover:to-purple-500 shadow-[0_0_24px_rgba(6,182,212,0.35)] hover:shadow-[0_0_32px_rgba(6,182,212,0.55)] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
            >
              {status.type === 'loading' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
