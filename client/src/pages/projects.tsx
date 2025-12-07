import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Server, Shield, Network, Monitor, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { MainLayout } from "@/components/layout/main-layout";
import heroImage from "@assets/generated_images/modern_server_room_hero.png";
import laptopImage from "@assets/generated_images/premium_laptop_product_shot.png";
import techBgImage from "@assets/generated_images/tech_network_abstract_background.png";

const categories = ["All", "Server", "Network", "Security", "Workstation"];

const projects = [
  {
    id: "1",
    title: "Dell PowerEdge R650xs Server Installation",
    description: "Complete enterprise server setup with RAID configuration for a manufacturing company, including virtualization and backup solutions.",
    category: "Server",
    client: "ABC Manufacturing Pvt Ltd",
    techStack: ["Dell PowerEdge", "Windows Server 2022", "Hyper-V", "RAID 10"],
    image: heroImage,
    value: "10 Lakhs",
  },
  {
    id: "2",
    title: "Enterprise Firewall Deployment",
    description: "Deployed Fortinet FortiGate firewall with advanced threat protection for a financial services firm.",
    category: "Security",
    client: "XYZ Financial Services",
    techStack: ["Fortinet", "VPN", "IDS/IPS", "Web Filtering"],
    image: techBgImage,
    value: "5 Lakhs",
  },
  {
    id: "3",
    title: "Campus-Wide Network Infrastructure",
    description: "Complete structured cabling and network setup for a educational institution with 500+ endpoints.",
    category: "Network",
    client: "Sri Vidya College",
    techStack: ["Cisco Switches", "Cat6 Cabling", "Ubiquiti WiFi", "VLAN"],
    image: laptopImage,
    value: "15 Lakhs",
  },
  {
    id: "4",
    title: "Trading Terminal Setup",
    description: "Multi-monitor trading workstations with real-time data feeds for a stock brokerage firm.",
    category: "Workstation",
    client: "TradePro Brokers",
    techStack: ["Custom PCs", "Multi-GPU", "UPS", "Low Latency Network"],
    image: heroImage,
    value: "8 Lakhs",
  },
  {
    id: "5",
    title: "NAS Storage Implementation",
    description: "High-availability network-attached storage solution with automated backup for a media company.",
    category: "Server",
    client: "Creative Media Studio",
    techStack: ["Synology NAS", "RAID 6", "10GbE", "Cloud Sync"],
    image: techBgImage,
    value: "6 Lakhs",
  },
  {
    id: "6",
    title: "Branch Office Network Connectivity",
    description: "Secure VPN tunnels connecting 5 branch offices with centralized management and monitoring.",
    category: "Network",
    client: "RetailMax India",
    techStack: ["Site-to-Site VPN", "SD-WAN", "Firewall", "QoS"],
    image: laptopImage,
    value: "12 Lakhs",
  },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Server":
        return Server;
      case "Network":
        return Network;
      case "Security":
        return Shield;
      case "Workstation":
        return Monitor;
      default:
        return Server;
    }
  };

  return (
    <MainLayout>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-5"
          style={{ backgroundImage: `url(${techBgImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full mb-6">
              Our Portfolio
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Innovative Solutions
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore our projects that enhance business efficiency and reliability. From server installations to complete network overhauls.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="rounded-full px-6"
                onClick={() => setSelectedCategory(category)}
                data-testid={`button-filter-${category.toLowerCase()}`}
              >
                {category}
              </Button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => {
                const CategoryIcon = getCategoryIcon(project.category);
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GlassCard className="overflow-hidden group h-full flex flex-col" data-testid={`card-project-${project.id}`}>
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-4 flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/90 backdrop-blur-sm flex items-center justify-center">
                            <CategoryIcon className="h-4 w-4 text-primary-foreground" />
                          </div>
                          <Badge variant="secondary" className="bg-black/50 text-white border-0 backdrop-blur-sm">
                            {project.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-2 flex-1">
                          {project.description}
                        </p>
                        {project.client && (
                          <p className="text-xs text-muted-foreground mb-3">
                            Client: <span className="font-medium text-foreground">{project.client}</span>
                          </p>
                        )}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                          {project.techStack.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{project.techStack.length - 3}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <span className="text-sm font-medium">
                            Project Value: <span className="text-primary">₹{project.value}</span>
                          </span>
                          <Button size="sm" variant="ghost" className="rounded-full">
                            View Details
                            <ArrowUpRight className="ml-1 h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-teal-600 p-12 md:p-16">
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Have a Project in Mind?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Let's discuss how we can help transform your IT infrastructure.
              </p>
              <Button
                size="lg"
                className="rounded-full px-8 bg-white text-primary hover:bg-white/90"
                data-testid="button-project-contact"
              >
                Start a Conversation
                <ArrowUpRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
