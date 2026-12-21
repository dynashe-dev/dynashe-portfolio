
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Mail,
  Copy,
  MessageCircle,
} from "lucide-react";

function Contact() {
  const email = "mawiredylan9@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      alert("Email address copied!");
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 bg-[#0b0b0b] px-6 py-28 lg:px-10 lg:py-36"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-6 text-xs font-semibold tracking-[0.3em] text-emerald-400">
            GET IN TOUCH / 05
          </p>

          <h2 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-8xl">
            Have an idea?
            <span className="block text-gray-500">
              Let's build it.
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-gray-400">
            Whether you have a project in mind, want to collaborate
            or simply want to connect, I'd be glad to hear from you.
          </p>
        </motion.div>

        {/* Contact panel */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid gap-8 rounded-3xl border border-white/10 bg-[#101010] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14"
        >
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
              <Mail size={23} />
            </div>

            <p className="mb-3 text-xs tracking-[0.2em] text-gray-500">
              EMAIL ADDRESS
            </p>

            <a
              href={`mailto:${email}`}
              className="break-all text-xl font-medium text-white transition-colors hover:text-emerald-400 sm:text-3xl"
            >
              {email}
            </a>

            <p className="mt-4 text-sm text-gray-500">
              The best way to reach me for enquiries and opportunities.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:flex-col">
            <a
              href={`mailto:${email}?subject=Project%20Enquiry`}
              className="flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-4 text-sm font-semibold text-black transition-colors hover:bg-emerald-300"
            >
              Send an Email
              <ArrowUpRight size={17} />
            </a>

            <button
              onClick={copyEmail}
              className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm text-white transition-colors hover:border-emerald-400/40 hover:text-emerald-400"
            >
              <Copy size={16} />
              Copy Email
            </button>
          </div>
        </motion.div>

        {/* Social links */}
        <div className="mt-12 flex flex-wrap items-center gap-7 border-t border-white/10 pt-8">
          <a
            href="https://github.com/dynashe-dev"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-emerald-400"
          >
            <Code2 size={22} />
            GitHub
          </a>

          <a
            href={`mailto:${email}`}
            className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-emerald-400"
          >
            <MessageCircle size={22} />
            Email
          </a>
        </div>

        {/* Brand statement */}
        <div className="mt-20 border-t border-white/5 pt-8">
          <p className="text-xs tracking-[0.25em] text-gray-600">
            DYNASHE — ENGINEERED FOR PERFORMANCE.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Contact;
