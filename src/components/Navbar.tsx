import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/acutus-logo.png";

const darkHeroRoutes: string[] = ["/"];

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "People", href: "/people" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const hasDarkHero = darkHeroRoutes.includes(location.pathname);
  const lightText = hasDarkHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-sm"
          : hasDarkHero
            ? "bg-transparent"
            : "bg-card shadow-sm"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-2 px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2 -ml-12">
          <img src={logo} alt="Acutus Law" className={`h-20 w-auto transition-all duration-300 ${lightText ? "brightness-0 invert" : ""}`} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8 font-nav">
          {navLinks.map((l) => {
            const cls = `text-xs font-semibold uppercase tracking-widest transition-colors hover:text-sage ${lightText ? "text-primary-foreground/80" : "text-foreground/70"}`;
            return l.href.startsWith("/") && !l.href.includes("#") ? (
              <Link key={l.href} to={l.href} className={cls}>
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href} className={cls}>
                {l.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/consultation"
            className="px-5 py-2.5 rounded-lg bg-sage text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Book a Consultation
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden p-2 ${lightText ? "text-primary-foreground" : "text-foreground"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border-t border-border overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-4 font-nav">
              {navLinks.map((l) =>
                l.href.startsWith("/") && !l.href.includes("#") ? (
                  <Link key={l.href} to={l.href} onClick={() => setMobileOpen(false)} className="text-xs font-semibold uppercase tracking-widest text-foreground/70 hover:text-sage transition-colors">
                    {l.label}
                  </Link>
                ) : (
                  <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-xs font-semibold uppercase tracking-widest text-foreground/70 hover:text-sage transition-colors">
                    {l.label}
                  </a>
                )
              )}
              <Link
                to="/consultation"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-5 py-2.5 rounded-lg bg-sage text-accent-foreground text-sm font-semibold text-center"
              >
                Book a Consultation
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
