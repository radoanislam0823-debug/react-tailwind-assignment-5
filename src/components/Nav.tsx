import logoText from "../assets/logo-text.png";

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#home" },
  { label: "Technologies", href: "#technologies" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="navbar mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Hamburger + Desktop Brand Logo */}
        <div className="navbar-start">
          <div className="dropdown md:hidden">
            <div
              tabIndex={0}
              role="button"
              aria-label="Open navigation menu"
              className="btn btn-ghost btn-square text-slate-700"
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content z-50 mt-3 w-52 rounded-box border border-slate-200 bg-white p-2 shadow-lg"
            >
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-medium text-slate-700 hover:text-slate-950"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a href="#home" className="hidden items-center md:inline-flex">
            <img
              src={logoText}
              alt="Dev Stack"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </a>
        </div>

        {/* Center: Mobile Brand Logo + Desktop Nav Links */}
        <div className="navbar-center">
          <a href="#home" className="inline-flex items-center md:hidden">
            <img
              src={logoText}
              alt="Dev Stack"
              className="h-7 w-auto object-contain"
            />
          </a>

          <ul className="menu menu-horizontal hidden gap-2 px-1 md:flex lg:gap-4">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-slate-600 hover:bg-transparent hover:text-slate-950"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Sign In & Sign Up */}
        <div className="navbar-end gap-1 sm:gap-2">
          <button
            type="button"
            className="btn btn-ghost btn-sm text-xs font-medium text-slate-700 hover:text-slate-950 sm:text-sm"
          >
            Sign In
          </button>
          <button
            type="button"
            className="btn btn-sm devstack-gradient-bg rounded-full border-0 px-4 text-xs font-semibold text-white shadow-sm hover:opacity-95 sm:px-5 sm:text-sm"
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}