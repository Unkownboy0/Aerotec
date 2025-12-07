import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Server, 
  Shield, 
  Monitor, 
  Headphones, 
  Network, 
  Wrench, 
  Cloud, 
  HardDrive,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeader } from "@/components/ui/section-header";
import { MainLayout } from "@/components/layout/main-layout";
import heroImage from "@assets/generated_images/modern_server_room_hero.png";

const services = [
  {
    icon: Server,
    title: "Server Installation",
    description: "Expert setup of enterprise servers for optimal business performance and reliability.",
    features: [
      "Dell PowerEdge rack server installation",
      "RAID configuration & optimization",
      "Windows/Linux server setup",
      "Virtualization solutions",
      "Performance tuning & monitoring",
    ],
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Shield,
    title: "Network Security",
    description: "Comprehensive firewall solutions to protect your business from cyber threats and ensure data integrity.",
    features: [
      "Enterprise firewall deployment",
      "Intrusion detection systems",
      "VPN configuration",
      "Security audits & assessment",
      "24/7 threat monitoring",
    ],
    color: "from-red-500 to-red-600",
  },
  {
    icon: Monitor,
    title: "Workstation Setup",
    description: "Tailored workstations designed for your specific business requirements and workflows.",
    features: [
      "Custom PC building",
      "Multi-monitor configurations",
      "CAD/Design workstations",
      "Trading terminals",
      "Video editing setups",
    ],
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Headphones,
    title: "IT Consulting",
    description: "Professional consulting to guide your IT strategy and digital transformation journey.",
    features: [
      "IT infrastructure assessment",
      "Technology roadmap planning",
      "Cost optimization strategies",
      "Vendor management",
      "Digital transformation consulting",
    ],
    color: "from-teal-500 to-teal-600",
  },
  {
    icon: Network,
    title: "Networking Solutions",
    description: "Robust networking infrastructure for seamless connectivity and communication.",
    features: [
      "LAN/WAN setup",
      "Structured cabling",
      "WiFi deployment",
      "Network switches & routers",
      "Bandwidth optimization",
    ],
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description: "Comprehensive maintenance services to keep your systems running at peak performance.",
    features: [
      "Annual maintenance contracts",
      "Emergency repair services",
      "Hardware upgrades",
      "Remote troubleshooting",
      "On-site technician support",
    ],
    color: "from-green-500 to-green-600",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Seamless cloud migration and management for enhanced scalability and flexibility.",
    features: [
      "Cloud migration services",
      "Hybrid cloud setup",
      "Backup & disaster recovery",
      "Cloud storage solutions",
      "Microsoft 365 deployment",
    ],
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: HardDrive,
    title: "Data Management",
    description: "Secure data storage and backup solutions to protect your critical business information.",
    features: [
      "NAS/SAN implementation",
      "Backup automation",
      "Data recovery services",
      "Storage optimization",
      "Archiving solutions",
    ],
    color: "from-pink-500 to-pink-600",
  },
];

export default function ServicesPage() {
  return (
    <MainLayout>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-5"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full mb-6">
              Professional Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Comprehensive IT Solutions
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From installation to maintenance and consulting, we provide end-to-end IT services to power your business growth and digital transformation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-8 h-full" data-testid={`card-service-${service.title.toLowerCase().replace(/\s/g, "-")}`}>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full mb-4">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                Your Trusted Technology Partner
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                With over 15 years of experience in commercial IT solutions, we understand the unique challenges businesses face. Our team of certified experts delivers tailored solutions that drive efficiency and growth.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Certified Experts</h4>
                    <p className="text-sm text-muted-foreground">Dell, HP & Microsoft certified professionals</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">24/7 Support</h4>
                    <p className="text-sm text-muted-foreground">Round-the-clock technical assistance</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Genuine Products</h4>
                    <p className="text-sm text-muted-foreground">100% authentic hardware & software</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Competitive Pricing</h4>
                    <p className="text-sm text-muted-foreground">Best value for enterprise solutions</p>
                  </div>
                </div>
              </div>
              <Link href="/contact">
                <Button className="rounded-full px-8" data-testid="button-service-contact">
                  Get a Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-teal-500/20 rounded-3xl blur-2xl" />
              <img
                src={heroImage}
                alt="IT Infrastructure"
                className="relative rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-teal-600 p-12 md:p-16">
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Need a Custom Solution?
              </h2>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                Every business is unique. Let us design a tailored IT solution that fits your specific requirements and budget.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="rounded-full px-8 bg-white text-primary hover:bg-white/90"
                    data-testid="button-custom-solution"
                  >
                    Request a Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <a href="tel:+919787771814">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 border-white/30 text-white hover:bg-white/10"
                    data-testid="button-call-now"
                  >
                    Call +91 97877 71814
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
