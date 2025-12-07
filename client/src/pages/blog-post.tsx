import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { Calendar, Clock, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MainLayout } from "@/components/layout/main-layout";
import heroImage from "@assets/generated_images/modern_server_room_hero.png";

const blogPost = {
  id: "1",
  title: "Top 10 Gaming PCs for 2025: Ultimate Performance Guide",
  excerpt: "Discover the best gaming PCs that deliver unparalleled performance for serious gamers.",
  content: `
## Introduction

The gaming PC landscape in 2025 is more exciting than ever, with powerful hardware options that deliver stunning visuals and smooth gameplay. Whether you're a casual gamer or a competitive esports enthusiast, choosing the right gaming PC is crucial for the best experience.

## What to Look for in a Gaming PC

When selecting a gaming PC, consider these key factors:

1. **Graphics Card (GPU)**: The heart of any gaming system. Look for NVIDIA RTX 40-series or AMD RX 7000 series for the best performance.

2. **Processor (CPU)**: Intel Core i7/i9 or AMD Ryzen 7/9 processors offer excellent gaming performance.

3. **RAM**: 16GB is the minimum for modern gaming, but 32GB is recommended for future-proofing.

4. **Storage**: NVMe SSD storage ensures fast load times and smooth performance.

5. **Cooling**: Adequate cooling is essential for sustained performance during long gaming sessions.

## Top Gaming PC Picks for 2025

### 1. Dell Alienware Aurora R16
The flagship gaming desktop from Alienware offers cutting-edge performance with Intel's latest processors and NVIDIA RTX 40-series graphics.

### 2. ASUS ROG Strix G35
A powerhouse that combines raw performance with stunning RGB lighting and excellent cooling.

### 3. HP OMEN 45L
Features a unique thermal design and easy upgradeability for gamers who want to grow with their system.

### 4. Lenovo Legion Tower 7i
Excellent value proposition with premium components and a sleek design.

### 5. MSI Trident X2
Compact yet powerful, perfect for those with limited desk space.

## Conclusion

Investing in a quality gaming PC is essential for the best gaming experience. Consider your gaming needs, budget, and future upgrade paths when making your decision. Visit Aerotech Systems for expert guidance and the best deals on gaming PCs.
  `,
  image: heroImage,
  author: "Aerotech Team",
  authorAvatar: null,
  category: "Gaming",
  publishedAt: "2024-12-01",
  readTime: 8,
};

export default function BlogPostPage() {
  const { id } = useParams<{ id: string }>();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <MainLayout>
      <article className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link href="/blog">
              <Button variant="ghost" className="mb-8 -ml-4" data-testid="button-back-blog">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>

            <Badge className="mb-4">{blogPost.category}</Badge>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              {blogPost.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 mb-8 text-muted-foreground">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={blogPost.authorAvatar || undefined} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {blogPost.author.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium text-foreground">{blogPost.author}</span>
              </div>
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {formatDate(blogPost.publishedAt)}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {blogPost.readTime} min read
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative rounded-2xl overflow-hidden mb-12"
          >
            <img
              src={blogPost.image}
              alt={blogPost.title}
              className="w-full h-64 md:h-96 object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            <div dangerouslySetInnerHTML={{ __html: blogPost.content.replace(/\n/g, '<br />').replace(/##\s(.+)/g, '<h2 class="text-2xl font-bold mt-8 mb-4">$1</h2>').replace(/###\s(.+)/g, '<h3 class="text-xl font-semibold mt-6 mb-3">$1</h3>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\d\.\s\*\*(.+?)\*\*:/g, '<div class="mt-2"><strong>$1:</strong>') }} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 pt-8 border-t border-border"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-medium">Share this article:</span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="rounded-full" data-testid="button-share-facebook">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full" data-testid="button-share-twitter">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full" data-testid="button-share-linkedin">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full" data-testid="button-share-copy">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </article>
    </MainLayout>
  );
}
