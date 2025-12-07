import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "wouter";
import { ArrowRight, Server, Shield, Monitor, Headphones, Laptop, Printer, Network, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeader } from "@/components/ui/section-header";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import { MainLayout } from "@/components/layout/main-layout";
import type { Testimonial, Service, Product } from "@shared/schema";
import heroImage from "@assets/generated_images/modern_server_room_hero.png";
import laptopImage from "@assets/generated_images/premium_laptop_product_shot.png";
import techBgImage from "@assets/generated_images/tech_network_abstract_background.png";

const stats = [
  { end: 500, suffix: "+", label: "Happy Clients" },
  { end: 15, suffix: "+", label: "Years Experience" },
  { end: 1000, suffix: "+", label: "Projects Completed" },
  { end: 24, suffix: "/7", label: "Support Available" },
];

const services = [
  {
    icon: Server,
    title: "Server Installation",
    description: "Expert setup of enterprise servers for optimal business performance and reliability.",
  },
  {
    icon: Shield,
    title: "Network Security",
    description: "Comprehensive firewall solutions to protect your business from cyber threats.",
  },
  {
    icon: Monitor,
    title: "Workstation Setup",
    description: "Tailored workstations designed for your specific business requirements.",
  },
  {
    icon: Headphones,
    title: "IT Consulting",
    description: "Professional consulting to guide your IT strategy and digital transformation.",
  },
];

const productCategories = [
  {
    title: "Multibrand Laptops",
    description: "Dell, HP, Lenovo, ASUS, Apple - performance and style for every need.",
    icon: Laptop,
    href: "/products?category=laptops",
    image: laptopImage,
  },
  {
    title: "Desktops & Workstations",
    description: "Built for excellence - from entry-level to high-performance systems.",
    icon: Monitor,
    href: "/products?category=desktops",
    image: heroImage,
  },
  {
    title: "Printers & Peripherals",
    description: "HP, Canon, Epson, Brother - precision printing solutions.",
    icon: Printer,
    href: "/products?category=printers",
    image: techBgImage,
  },
];

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sun Ragu",
    role: "Business Owner",
    company: "",
    content: "Aerotec transformed our IT infrastructure. Their expertise in servers and networking has significantly improved our efficiency. Highly recommend their consulting services for any business!",
    rating: 5,
    avatar: null,
  },
  {
    id: "2",
    name: "Ilamurugu",
    role: "Customer",
    company: "",
    content: "I purchased an MSI GP63 Leopard 8RE laptop here. Their hospitality was very welcoming and the laptop was really good. Excellent service!",
    rating: 5,
    avatar: null,
  },
  {
    id: "3",
    name: "Sethuraman",
    role: "Customer",
    company: "",
    content: "One of the best places in Erode to get all your computer needs at one point at very low price. They sell only genuine products.",
    rating: 5,
    avatar: null,
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <MainLayout>
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase bg-primary/20 text-primary-foreground rounded-full mb-6 backdrop-blur-sm border border-white/10">
              Premium IT Solutions
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            Your Partner in
            <br />
            <span className="bg-gradient-to-r from-primary to-teal-300 bg-clip-text text-transparent">
              Commercial IT Solutions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Cutting-edge technology solutions for your business needs, from installation to maintenance and consulting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact">
              <Button
                size="lg"
                className="rounded-full px-8 text-base shadow-lg shadow-primary/25"
                data-testid="button-hero-contact"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 text-base bg-white/10 border-white/20 text-white backdrop-blur-sm hover:bg-white/20"
                data-testid="button-hero-learn"
              >
                Explore Services
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ opacity: [1, 0], y: [0, 10] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 rounded-full bg-white"
            />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => (
              <AnimatedCounter key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="What We Offer"
            title="Comprehensive IT Solutions"
            description="Expert installation, maintenance, and consulting for all your commercial IT needs and technology growth."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <Button variant="outline" className="rounded-full px-8" data-testid="button-view-all-services">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Products"
            title="Premium Technology Solutions"
            description="Discover the perfect hardware for every need with our curated selection of top brands."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {productCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={category.href}>
                  <GlassCard className="overflow-hidden group cursor-pointer h-full">
                    <div className="relative h-48 overflow-hidden">
                      <motion.img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/90 backdrop-blur-sm flex items-center justify-center">
                          <category.icon className="h-5 w-5 text-primary-foreground" />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/products">
              <Button className="rounded-full px-8" data-testid="button-browse-products">
                Browse All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section
        className="py-24 md:py-32 relative overflow-hidden"
        style={{
          backgroundImage: `url(${techBgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-background/90 dark:bg-background/95 backdrop-blur-sm" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Testimonials"
            title="What Our Clients Say"
            description="Don't just take our word for it. Hear from businesses that have transformed with our solutions."
          />

          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-teal-600 p-12 md:p-16">
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
              >
                Ready to Transform Your IT Infrastructure?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-white/80 text-lg mb-8 leading-relaxed"
              >
                Let us help you build a robust, secure, and efficient technology foundation for your business growth.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="rounded-full px-8 bg-white text-primary hover:bg-white/90"
                    data-testid="button-cta-contact"
                  >
                    Get a Free Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/projects">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 border-white/30 text-white hover:bg-white/10"
                    data-testid="button-cta-projects"
                  >
                    View Our Projects
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
