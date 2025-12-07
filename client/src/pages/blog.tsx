import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Calendar, Clock, User, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { MainLayout } from "@/components/layout/main-layout";
import type { BlogPost } from "@shared/schema";
import heroImage from "@assets/generated_images/modern_server_room_hero.png";
import laptopImage from "@assets/generated_images/premium_laptop_product_shot.png";
import techBgImage from "@assets/generated_images/tech_network_abstract_background.png";

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Top 10 Gaming PCs for 2025: Ultimate Performance Guide",
    excerpt: "Discover the best gaming PCs that deliver unparalleled performance for serious gamers. From high-end builds to value picks.",
    content: "",
    image: heroImage,
    author: "Aerotech Team",
    category: "Gaming",
    publishedAt: "2024-12-01",
    readTime: 8,
  },
  {
    id: "2",
    title: "Dell PowerEdge Server Setup: Complete Installation Guide",
    excerpt: "Step-by-step guide to setting up Dell PowerEdge rack servers for enterprise environments, including RAID configuration.",
    content: "",
    image: techBgImage,
    author: "Tech Support",
    category: "Servers",
    publishedAt: "2024-11-28",
    readTime: 12,
  },
  {
    id: "3",
    title: "Choosing the Right Laptop for Your Business Needs",
    excerpt: "A comprehensive comparison of business laptops from Dell, HP, Lenovo, and ASUS to help you make the right choice.",
    content: "",
    image: laptopImage,
    author: "Product Team",
    category: "Laptops",
    publishedAt: "2024-11-25",
    readTime: 6,
  },
  {
    id: "4",
    title: "Network Security Best Practices for Small Businesses",
    excerpt: "Essential security measures every small business should implement to protect against cyber threats and data breaches.",
    content: "",
    image: techBgImage,
    author: "Security Team",
    category: "Security",
    publishedAt: "2024-11-20",
    readTime: 10,
  },
  {
    id: "5",
    title: "The Future of IT Infrastructure: Trends to Watch in 2025",
    excerpt: "Explore emerging technologies and trends that will shape the future of enterprise IT infrastructure.",
    content: "",
    image: heroImage,
    author: "Aerotech Team",
    category: "Industry",
    publishedAt: "2024-11-15",
    readTime: 7,
  },
  {
    id: "6",
    title: "Printer Buying Guide: Laser vs Inkjet for Business Use",
    excerpt: "Understanding the differences between laser and inkjet printers to make the best choice for your office.",
    content: "",
    image: laptopImage,
    author: "Product Team",
    category: "Printers",
    publishedAt: "2024-11-10",
    readTime: 5,
  },
];

const categories = ["All", "Gaming", "Servers", "Laptops", "Security", "Industry", "Printers"];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts[0];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <MainLayout>
      <section className="pt-24 pb-12 bg-gradient-to-b from-card to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full mb-6">
              Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Insights & Updates
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay informed with the latest technology news, tips, and guides from our expert team.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Link href={`/blog/${featuredPost.id}`}>
              <GlassCard className="overflow-hidden group cursor-pointer" data-testid="card-featured-post">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto overflow-hidden">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent lg:bg-gradient-to-r" />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <Badge className="w-fit mb-4">{featuredPost.category}</Badge>
                    <h2 className="text-2xl lg:text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {featuredPost.author}
                      </span>
                      <span className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {formatDate(featuredPost.publishedAt)}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {featuredPost.readTime} min read
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Link>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 rounded-full"
                data-testid="input-blog-search"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`button-category-${category.toLowerCase()}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/${post.id}`}>
                  <GlassCard className="overflow-hidden group h-full cursor-pointer" data-testid={`card-blog-${post.id}`}>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <Badge className="absolute top-4 left-4">{post.category}</Badge>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(post.publishedAt)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime} min
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <h3 className="text-lg font-semibold mb-2">No articles found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
