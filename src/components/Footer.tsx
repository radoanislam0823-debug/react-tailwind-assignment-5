import logoText from "../assets/logo-text.png";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/70 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <img
                src={logoText}
                alt="DevStack Builder"
                className="h-7 w-auto object-contain"
              />
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Curate, compare, and organize modern frontend, backend, database,
              and DevOps technologies for your next build.
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition hover:border-pink-400 hover:text-pink-600"
              >
                GH
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition hover:border-pink-400 hover:text-pink-600"
              >
                IN
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition hover:border-pink-400 hover:text-pink-600"
              >
                X
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#technologies"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Technologies
                </a>
              </li>
              <li>
                <a
                  href="#technologies"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Stack Builder
                </a>
              </li>
              <li>
                <a
                  href="#home"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Overview
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#technologies"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Resources
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@devstackbuilder.example"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#privacy"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 DevStack Builder. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              className="transition hover:text-slate-800"
            >
              Privacy
            </a>
            <a
              href="#terms"
              className="transition hover:text-slate-800"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}