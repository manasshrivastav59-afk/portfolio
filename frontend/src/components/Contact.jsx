import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: null,
    error: null
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: null, error: null });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok) {
        setStatus({ submitting: false, success: 'Message sent successfully! I will get back to you soon.', error: null });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ submitting: false, success: null, error: data.message || 'Failed to send message. Please try again.' });
      }
    } catch (err) {
      setStatus({ submitting: false, success: null, error: 'Network error. Please make sure the backend is running.' });
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-cyanGlow/5 rounded-full blur-[120px] -z-10" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white inline-flex items-center gap-3">
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
          GET IN TOUCH
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
        </h2>
        <p className="text-gray-400 font-mono text-xs mt-2 uppercase tracking-[0.3em]">
          Ping my interface & leave messages
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Contact Cards & Info */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Let's build something intelligent.</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              Feel free to reach out to me for project collaborations, internship opportunities, or general technical discussions. I will get back to you within 24 hours.
            </p>

            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyanGlow/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-cyanGlow/10 text-cyanGlow flex items-center justify-center border border-cyanGlow/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-gray-400 uppercase">Email Me</h4>
                  <a href="mailto:manashrivastav59@gmail.com" className="text-sm font-semibold text-white hover:text-cyanGlow transition-colors duration-200">
                    manashrivastav59@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyanGlow/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-blueGlow/10 text-blue-400 flex items-center justify-center border border-blueGlow/20">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-gray-400 uppercase">Call Me</h4>
                  <a href="tel:+917688959421" className="text-sm font-semibold text-white hover:text-cyanGlow transition-colors duration-200">
                    +91 76889 59421
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyanGlow/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-gray-400 uppercase">Location</h4>
                  <p className="text-sm font-semibold text-white">
                    10/06 Pratap Nagar, Sanganer, Jaipur, Rajasthan, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/in/manas-shrivastav-8a19313bb?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-cyanGlow/10 border border-white/10 hover:border-cyanGlow/40 hover:text-cyanGlow text-gray-300 transition-all duration-300"
            >
              <Linkedin className="w-4 h-4" /> <span className="text-xs font-semibold">LinkedIn</span>
            </a>
            <a
              href="https://github.com/manasshrivastav59-afk"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-cyanGlow/10 border border-white/10 hover:border-cyanGlow/40 hover:text-cyanGlow text-gray-300 transition-all duration-300"
            >
              <Github className="w-4 h-4" /> <span className="text-xs font-semibold">GitHub</span>
            </a>
          </div>
        </div>

        {/* Right Side: Contact Form & Maps */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl bg-[#090b20]/60 border border-white/5 space-y-4 backdrop-blur-sm text-left">
            <h4 className="text-lg font-bold text-white mb-2">Send Message</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-400">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-cyanGlow text-white text-sm outline-none transition-all duration-300"
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-400">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="e.g. john@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-cyanGlow text-white text-sm outline-none transition-all duration-300"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-400">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="e.g. Project Inquiry"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-cyanGlow text-white text-sm outline-none transition-all duration-300"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-400">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Hi Manas, I would love to talk about..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-cyanGlow text-white text-sm outline-none resize-none transition-all duration-300"
              />
            </div>

            {/* Status prompts */}
            {status.success && (
              <p className="text-green-400 text-xs font-semibold">{status.success}</p>
            )}
            {status.error && (
              <p className="text-red-400 text-xs font-semibold">{status.error}</p>
            )}

            <button
              type="submit"
              disabled={status.submitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyanGlow to-blueGlow hover:shadow-[0_0_15px_#D4AF37] text-white font-semibold text-sm flex items-center justify-center gap-2 transform active:scale-95 transition-all duration-300 disabled:opacity-50"
            >
              {status.submitting ? (
                <>Sending...</>
              ) : (
                <>
                  Send Transmission <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Embedded Google Maps locator of Arya College Kukas */}
          <div className="w-full h-64 rounded-3xl overflow-hidden border border-white/5 shadow-lg relative">
            <iframe
              title="Arya College Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3553.844781423236!2d75.89563837537389!3d27.034984276574514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m1s0x396dba4149b5c397%3A0xe546b4cc57519bf5!2sArya%20College%20of%20Engineering%20%26%20IT!5e0!3m2!1sen!2sin!4v1719231802958!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale invert contrast-125 opacity-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
