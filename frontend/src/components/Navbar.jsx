import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { id: "experience", label: "Experience" },
  { id: "gallery", label: "Beyond the Audience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ name }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-black/60 border-b border-white/8"
          : "bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="flex items-center justify-between px-6 sm:px-10 lg:px-20 py-5">
        <Link
          to="/"
          className="font-serif-display text-2xl tracking-tight"
          data-testid="navbar-logo"
        >
          {name || "Farzeen Soha"}
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-xs tracking-[0.22em] uppercase">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-[#A1A1AA] hover:text-white link-underline transition-colors"
              data-testid={`nav-link-${l.id}`}
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/admin"
            className="text-[#7A907C] hover:text-white text-[0.65rem] opacity-70 hover:opacity-100"
            data-testid="nav-admin-link"
          >
            ·
          </Link>
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center bg-white text-black hover:bg-[#7A907C] hover:text-white px-5 py-2 text-xs tracking-[0.2em] uppercase transition-colors"
          data-testid="navbar-contact-btn"
        >
          Say Hello
        </a>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          data-testid="navbar-menu-toggle"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden backdrop-blur-xl bg-black/85 border-t border-white/10 px-6 py-8 space-y-5">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="block text-sm tracking-[0.22em] uppercase text-[#D4D4D8]"
              data-testid={`mobile-nav-${l.id}`}
            >
              {l.label}
            </a>
          ))}
          <Link to="/admin" className="block text-[#7A907C] text-xs">
            Admin
          </Link>
        </div>
      )}
    </header>
  );
}
