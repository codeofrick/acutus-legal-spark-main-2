import logo from "@/assets/acutus-logo.png";

const Footer = () => (
  <footer className="gradient-navy py-16">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <img src={logo} alt="Acutus Law" className="h-16 w-auto brightness-0 invert mb-4 -ml-8" />
          <p className="text-sm text-primary-foreground/60 max-w-sm leading-relaxed">
            Commercial law practice engineered for high-growth companies. Advising founders, funds, and enterprises from Lagos to global markets.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-primary-foreground text-sm mb-4">Quick Links</h4>
          <nav className="flex flex-col gap-2">
            {["About", "Services", "FAQ", "Blog", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g, "")}`} className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors">
                {l}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <h4 className="font-heading text-primary-foreground text-sm mb-4">Connect</h4>
          <nav className="flex flex-col gap-2">
            {["LinkedIn", "Twitter / X", "Instagram"].map((s) => (
              <a key={s} href="#" className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors">
                {s}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} Acutus Law. All rights reserved.
        </p>
        <p className="text-xs text-primary-foreground/30">
          This website does not constitute legal advice. Please contact us for specific legal counsel.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
