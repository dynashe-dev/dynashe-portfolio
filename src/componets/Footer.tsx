
import { ArrowUpRight, Code2, ArrowUp } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080808] px-6 pb-8 pt-16 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Main footer */}
        <div className="grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-2xl font-bold tracking-widest text-white"
            >
              DYNA<span className="text-emerald-400">SHE.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
              Building purposeful digital experiences through
              thoughtful engineering, clean code and continuous
              innovation.
            </p>

            <p className="mt-6 text-xs font-medium tracking-[0.2em] text-emerald-400">
              ENGINEERED FOR PERFORMANCE.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-xs font-semibold tracking-[0.2em] text-white">
              NAVIGATION
            </h3>

            <ul className="space-y-4">
              {[
                ["Home", "#home"],
                ["About", "#about"],
                ["Expertise", "#skills"],
                ["Projects", "#projects"],
                ["Approach", "#approach"],
                ["Contact", "#contact"],
              ].map(([name, href]) => (
                <li key={name}>
                  <a
                    href={href}
                    className="text-sm text-gray-500 transition-colors hover:text-emerald-400"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-6 text-xs font-semibold tracking-[0.2em] text-white">
              CONNECT
            </h3>

            <div className="space-y-5">
              <a
                href="https://github.com/dynashe-dev"
                target="_blank"
                rel="noreferrer"
                className="flex w-fit items-center gap-3 text-sm text-gray-500 transition-colors hover:text-emerald-400"
              >
                <Code2 size={17} />
                GitHub
                <ArrowUpRight size={14} />
              </a>

              <a
                href="mailto:mawiredylan9@gmail.com"
                className="flex w-fit items-center gap-3 text-sm text-gray-500 transition-colors hover:text-emerald-400"
              >
                Email
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-gray-600">
            © {currentYear} DYNASHE. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <p className="text-xs text-gray-600">
              Designed & Engineered with purpose.
            </p>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-emerald-400/40 hover:text-emerald-400"
            >
              <ArrowUp size={17} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
