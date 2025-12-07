import { 
  type User, type InsertUser,
  type Product, type InsertProduct,
  type Service, type InsertService,
  type Project, type InsertProject,
  type BlogPost, type InsertBlogPost,
  type Testimonial, type InsertTestimonial,
  type ContactSubmission, type InsertContactSubmission
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getServices(): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  getProjectsByCategory(category: string): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  getBlogPostsByCategory(category: string): Promise<BlogPost[]>;
  createBlogPost(blogPost: InsertBlogPost): Promise<BlogPost>;
  
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  getContactSubmissions(): Promise<ContactSubmission[]>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private services: Map<string, Service>;
  private projects: Map<string, Project>;
  private blogPosts: Map<string, BlogPost>;
  private testimonials: Map<string, Testimonial>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.services = new Map();
    this.projects = new Map();
    this.blogPosts = new Map();
    this.testimonials = new Map();
    this.contactSubmissions = new Map();
    
    this.seedData();
  }

  private seedData() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Dell Latitude 5540",
        description: "15.6-inch business laptop with Intel Core i7, 16GB RAM, 512GB SSD",
        price: 89999,
        originalPrice: 99999,
        category: "laptops",
        brand: "Dell",
        image: "/assets/generated_images/premium_laptop_product_shot.png",
        specs: "Intel Core i7-1365U, 16GB DDR5, 512GB NVMe SSD, 15.6\" FHD IPS",
        inStock: true,
        featured: true,
      },
      {
        name: "HP EliteBook 840 G10",
        description: "14-inch premium business ultrabook with Intel Core i5",
        price: 84999,
        originalPrice: 94999,
        category: "laptops",
        brand: "HP",
        image: "/assets/generated_images/premium_laptop_product_shot.png",
        specs: "Intel Core i5-1345U, 16GB DDR5, 256GB SSD, 14\" FHD",
        inStock: true,
        featured: true,
      },
      {
        name: "Lenovo ThinkPad X1 Carbon",
        description: "Ultra-lightweight business laptop with stunning display",
        price: 129999,
        originalPrice: 149999,
        category: "laptops",
        brand: "Lenovo",
        image: "/assets/generated_images/premium_laptop_product_shot.png",
        specs: "Intel Core i7-1365U, 16GB, 512GB SSD, 14\" 2.8K OLED",
        inStock: true,
        featured: false,
      },
      {
        name: "Dell OptiPlex 7010",
        description: "Small form factor desktop for business productivity",
        price: 54999,
        originalPrice: 64999,
        category: "desktops",
        brand: "Dell",
        image: "/assets/generated_images/modern_server_room_hero.png",
        specs: "Intel Core i5-13500, 8GB DDR4, 256GB SSD, Windows 11 Pro",
        inStock: true,
        featured: true,
      },
      {
        name: "HP LaserJet Pro M404dn",
        description: "Monochrome laser printer for small to medium businesses",
        price: 24999,
        originalPrice: 29999,
        category: "printers",
        brand: "HP",
        image: "/assets/generated_images/tech_network_abstract_background.png",
        specs: "Up to 40ppm, Duplex printing, Ethernet, USB",
        inStock: true,
        featured: false,
      },
      {
        name: "Canon imageCLASS MF449x",
        description: "All-in-one monochrome laser printer with fax",
        price: 34999,
        originalPrice: 39999,
        category: "printers",
        brand: "Canon",
        image: "/assets/generated_images/tech_network_abstract_background.png",
        specs: "Print/Copy/Scan/Fax, 40ppm, WiFi, Mobile Print",
        inStock: true,
        featured: false,
      },
      {
        name: "ASUS ROG Strix G16",
        description: "High-performance gaming laptop with RTX 4060",
        price: 124999,
        originalPrice: 139999,
        category: "laptops",
        brand: "ASUS",
        image: "/assets/generated_images/premium_laptop_product_shot.png",
        specs: "Intel Core i7-13650HX, 16GB, RTX 4060, 16\" QHD 165Hz",
        inStock: true,
        featured: true,
      },
      {
        name: "Logitech MK545 Wireless Combo",
        description: "Advanced wireless keyboard and mouse combo",
        price: 4999,
        originalPrice: 5999,
        category: "accessories",
        brand: "Logitech",
        image: "/assets/generated_images/tech_network_abstract_background.png",
        specs: "Wireless 2.4GHz, Unifying receiver, 3-year battery life",
        inStock: true,
        featured: false,
      },
    ];

    const sampleServices: InsertService[] = [
      {
        title: "Server Installation & Setup",
        description: "Expert setup of enterprise servers for optimal business performance and reliability.",
        longDescription: "We provide comprehensive server installation services including hardware setup, operating system installation, network configuration, and security hardening. Our team ensures your server infrastructure is optimized for your specific business needs.",
        icon: "Server",
        features: "Hardware installation, OS setup, Network configuration, Security hardening, Performance optimization, Documentation",
      },
      {
        title: "Network Security Solutions",
        description: "Comprehensive firewall solutions to protect your business from cyber threats.",
        longDescription: "Protect your business with our advanced network security solutions. We deploy enterprise-grade firewalls, intrusion detection systems, and continuous monitoring to keep your data safe from evolving cyber threats.",
        icon: "Shield",
        features: "Firewall setup, VPN configuration, Threat monitoring, Security audits, Incident response, Compliance support",
      },
      {
        title: "Workstation Setup & Configuration",
        description: "Tailored workstations designed for your specific business requirements.",
        longDescription: "From individual workstations to entire office deployments, we configure systems optimized for your workflow. We handle hardware selection, software installation, and integration with your existing infrastructure.",
        icon: "Monitor",
        features: "Hardware selection, Software installation, Domain integration, Data migration, User training, Ongoing support",
      },
      {
        title: "IT Consulting & Strategy",
        description: "Professional consulting to guide your IT strategy and digital transformation.",
        longDescription: "Our experienced consultants help you make informed technology decisions. We analyze your current infrastructure, identify areas for improvement, and develop comprehensive IT roadmaps aligned with your business goals.",
        icon: "Lightbulb",
        features: "Infrastructure assessment, Technology roadmap, Vendor evaluation, Budget planning, Risk assessment, Implementation guidance",
      },
      {
        title: "Computer & Laptop Repair",
        description: "Fast and reliable repair services for all brands of computers and laptops.",
        longDescription: "Our certified technicians diagnose and repair hardware and software issues for all major brands. From screen replacements to motherboard repairs, we get your devices back to optimal condition quickly.",
        icon: "Wrench",
        features: "Hardware diagnostics, Component replacement, Virus removal, Data recovery, OS reinstallation, Warranty service",
      },
      {
        title: "Annual Maintenance Contracts",
        description: "Comprehensive AMC packages for worry-free IT infrastructure management.",
        longDescription: "Our Annual Maintenance Contracts provide peace of mind with regular maintenance, priority support, and preventive care for your IT infrastructure. Choose from flexible plans tailored to your business size and needs.",
        icon: "FileCheck",
        features: "Preventive maintenance, Priority support, Hardware replacement, Software updates, Regular health checks, 24/7 helpdesk",
      },
    ];

    const sampleProjects: InsertProject[] = [
      {
        title: "Enterprise Data Center Setup",
        description: "Complete data center infrastructure for a leading manufacturing company including server racks, networking, and cooling systems.",
        category: "Infrastructure",
        image: "/assets/generated_images/modern_server_room_hero.png",
        client: "Sterling Manufacturing Pvt. Ltd.",
        techStack: "Dell PowerEdge Servers, Cisco Networking, VMware vSphere, NetApp Storage",
      },
      {
        title: "Hospital IT Infrastructure",
        description: "End-to-end IT setup for a 200-bed hospital including workstations, networking, and medical software integration.",
        category: "Healthcare",
        image: "/assets/generated_images/tech_network_abstract_background.png",
        client: "City General Hospital",
        techStack: "HP Enterprise, Fortinet Security, HL7 Integration, EMR Systems",
      },
      {
        title: "Educational Institution Network",
        description: "Campus-wide network deployment for a college with 50+ classrooms and computer labs.",
        category: "Education",
        image: "/assets/generated_images/modern_server_room_hero.png",
        client: "Erode Arts & Science College",
        techStack: "Ubiquiti WiFi, TP-Link Switches, Lenovo Workstations, Windows Server",
      },
      {
        title: "Retail Chain POS System",
        description: "Multi-location POS system implementation with centralized inventory management.",
        category: "Retail",
        image: "/assets/generated_images/premium_laptop_product_shot.png",
        client: "Lifestyle Stores",
        techStack: "Custom POS Software, Barcode Systems, Cloud Sync, Thermal Printers",
      },
    ];

    const sampleBlogPosts: InsertBlogPost[] = [
      {
        title: "Choosing the Right Laptop for Your Business",
        excerpt: "A comprehensive guide to selecting business laptops that balance performance, portability, and budget.",
        content: "Selecting the right laptop for your business needs is crucial for productivity and employee satisfaction. In this guide, we explore key factors including processor performance, RAM requirements, storage options, display quality, and battery life. We compare popular business laptop lines from Dell, HP, and Lenovo to help you make an informed decision.\n\nKey considerations include:\n- Processor: Intel Core i5 or i7 for business applications\n- RAM: Minimum 16GB for multitasking\n- Storage: SSD for faster boot and application loading\n- Display: Full HD IPS panel for accurate colors\n- Build Quality: MIL-STD certified for durability",
        image: "/assets/generated_images/premium_laptop_product_shot.png",
        author: "Aerotech Team",
        category: "Buying Guide",
        publishedAt: "2024-01-15",
        readTime: 8,
      },
      {
        title: "Top 5 Cybersecurity Threats in 2024",
        excerpt: "Stay ahead of emerging security threats with our analysis of the most dangerous cyber attacks targeting businesses.",
        content: "As businesses become increasingly digital, cybersecurity threats continue to evolve. Here are the top 5 threats to watch in 2024:\n\n1. Ransomware 2.0: More sophisticated attacks targeting backups\n2. Supply Chain Attacks: Compromising software vendors\n3. AI-Powered Phishing: Harder to detect scam emails\n4. IoT Vulnerabilities: Unsecured devices as entry points\n5. Cloud Misconfigurations: Data exposure from settings errors\n\nProtect your business with proper security measures, employee training, and regular security audits.",
        image: "/assets/generated_images/tech_network_abstract_background.png",
        author: "Security Team",
        category: "Security",
        publishedAt: "2024-02-01",
        readTime: 6,
      },
      {
        title: "The Future of Remote Work Technology",
        excerpt: "Explore the technologies shaping the future of remote and hybrid work environments.",
        content: "Remote work is here to stay, and technology continues to evolve to support distributed teams. Key trends include:\n\n- Virtual Reality Meetings: Immersive collaboration spaces\n- AI Assistants: Automated meeting summaries and scheduling\n- Zero Trust Security: Protecting data across any location\n- Cloud-First Infrastructure: Scalable, accessible systems\n- Unified Communications: Integrated chat, video, and calls\n\nInvesting in the right technology stack is essential for maintaining productivity and collaboration in hybrid work environments.",
        image: "/assets/generated_images/modern_server_room_hero.png",
        author: "Tech Insights",
        category: "Technology",
        publishedAt: "2024-02-15",
        readTime: 7,
      },
    ];

    const sampleTestimonials: InsertTestimonial[] = [
      {
        name: "Sun Ragu",
        role: "Business Owner",
        company: "SR Enterprises",
        content: "Aerotec transformed our IT infrastructure. Their expertise in servers and networking has significantly improved our efficiency. Highly recommend their consulting services for any business!",
        rating: 5,
        avatar: null,
      },
      {
        name: "Ilamurugu",
        role: "Customer",
        company: null,
        content: "I purchased an MSI GP63 Leopard 8RE laptop here. Their hospitality was very welcoming and the laptop was really good. Excellent service!",
        rating: 5,
        avatar: null,
      },
      {
        name: "Sethuraman",
        role: "Customer",
        company: null,
        content: "One of the best places in Erode to get all your computer needs at one point at very low price. They sell only genuine products.",
        rating: 5,
        avatar: null,
      },
      {
        name: "Priya Krishnan",
        role: "IT Manager",
        company: "Textile Mills Ltd.",
        content: "We've been working with Aerotech for over 5 years. Their AMC service is exceptional - quick response times and knowledgeable technicians.",
        rating: 5,
        avatar: null,
      },
      {
        name: "Rajesh Kumar",
        role: "Director",
        company: "Kumar Trading Co.",
        content: "Best place for genuine Dell products in Erode. Their after-sales support is outstanding. Highly recommended for business laptops.",
        rating: 5,
        avatar: null,
      },
    ];

    sampleProducts.forEach((product) => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });

    sampleServices.forEach((service) => {
      const id = randomUUID();
      this.services.set(id, { ...service, id });
    });

    sampleProjects.forEach((project) => {
      const id = randomUUID();
      this.projects.set(id, { ...project, id });
    });

    sampleBlogPosts.forEach((post) => {
      const id = randomUUID();
      this.blogPosts.set(id, { ...post, id });
    });

    sampleTestimonials.forEach((testimonial) => {
      const id = randomUUID();
      this.testimonials.set(id, { ...testimonial, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category
    );
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.featured
    );
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = { ...product, id };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async createService(service: InsertService): Promise<Service> {
    const id = randomUUID();
    const newService: Service = { ...service, id };
    this.services.set(id, newService);
    return newService;
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async getProjectsByCategory(category: string): Promise<Project[]> {
    return Array.from(this.projects.values()).filter(
      (project) => project.category === category
    );
  }

  async createProject(project: InsertProject): Promise<Project> {
    const id = randomUUID();
    const newProject: Project = { ...project, id };
    this.projects.set(id, newProject);
    return newProject;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values());
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async getBlogPostsByCategory(category: string): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).filter(
      (post) => post.category === category
    );
  }

  async createBlogPost(blogPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const newPost: BlogPost = { ...blogPost, id };
    this.blogPosts.set(id, newPost);
    return newPost;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const newTestimonial: Testimonial = { ...testimonial, id };
    this.testimonials.set(id, newTestimonial);
    return newTestimonial;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const newSubmission: ContactSubmission = { 
      ...submission, 
      id, 
      createdAt: new Date().toISOString() 
    };
    this.contactSubmissions.set(id, newSubmission);
    return newSubmission;
  }
}

export const storage = new MemStorage();
