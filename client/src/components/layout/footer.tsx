import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Linkedin, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUpRight
} from "lucide-react";
import logoPath from "@assets/logo.jpg";

const footerLinks = {
  products: [
    { label: "Laptops", href: "/products?category=laptops" },
    { label: "Desktops", href: "/products?category=desktops" },
    { label: "Printers", href: "/products?category=printers" },
    { label: "Accessories", href: "/products?category=accessories" },
  ],
  services: [
    { label: "Server Installation", href: "/services" },
    { label: "Network Security", href: "/services" },
    { label: "IT Consulting", href: "/services" },
    { label: "Maintenance", href: "/services" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/AerotechSystemsComputerSalesService", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/aerotech.systems", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/channel/UC4G8dpsyYthH_lbMsbEJELg", label: "Youtube" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/aerotech-systems-286a4596/", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/aerotechsys", label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 cursor-pointer mb-6"
              >
                <img
                  src={logoPath}
                  alt="Aerotech Systems"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <span className="text-xl font-bold tracking-tight">
                    AEROTECH
                  </span>
                  <span className="text-xs block text-muted-foreground tracking-widest">
                    SYSTEMS
                  </span>
                </div>
              </motion.div>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm leading-relaxed">
              Your trusted partner for comprehensive commercial IT solutions. From servers and firewalls to desktops and networking—we empower businesses with reliable technology.
            </p>
            
            <div className="space-y-3">
              <a
                href="mailto:corporate@aerotec.in"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-email"
              >
                <Mail className="h-4 w-4" />
                <span>corporate@aerotec.in</span>
              </a>
              <a
                href="tel:+919787771814"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-phone"
              >
                <Phone className="h-4 w-4" />
                <span>+91 97877 71814</span>
              </a>
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span className="text-sm">
                  277, 1, Brough Road, Near Agarwal Sweets,<br />
                  Erode, Tamil Nadu 638001, India
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span
                      className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer inline-flex items-center gap-1 group"
                      data-testid={`link-footer-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span
                      className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer inline-flex items-center gap-1 group"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span
                      className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer inline-flex items-center gap-1 group"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Aerotech Systems. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid={`link-social-${social.label.toLowerCase()}`}
                aria-label={social.label}
              >
                <social.icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
