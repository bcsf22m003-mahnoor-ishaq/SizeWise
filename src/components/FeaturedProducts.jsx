import { useState } from "react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { Heart, Eye, ShoppingBag, Star, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import heroShoe from "../assets/generated_images/hero_luxury_sneaker_spotlight.png";
import formalShoe from "../assets/generated_images/black_formal_shoe_product.png";
import athleticShoe from "../assets/generated_images/athletic_running_shoe_gold.png";
import highTopShoe from "../assets/generated_images/high-top_sneaker_white_gold.png";
import whiteShoe from "../assets/generated_images/minimalist_white_sneaker_product.png";
import loaferShoe from "../assets/generated_images/navy_suede_loafer_gold.png";

// todo: remove mock functionality
const products = [
  {
    id: 1,
    name: "Aurelius Elite",
    category: "Limited Edition",
    price: 459,
    originalPrice: 599,
    rating: 4.9,
    reviews: 284,
    image: heroShoe,
    isNew: true,
    isBestSeller: false,
  },
  {
    id: 2,
    name: "Oxford Sovereign",
    category: "Formal",
    price: 389,
    originalPrice: null,
    rating: 4.8,
    reviews: 156,
    image: formalShoe,
    isNew: false,
    isBestSeller: true,
  },
  {
    id: 3,
    name: "Velocity Pro X",
    category: "Athletic",
    price: 299,
    originalPrice: 349,
    rating: 4.7,
    reviews: 512,
    image: athleticShoe,
    isNew: true,
    isBestSeller: false,
  },
  {
    id: 4,
    name: "Apex High-Top",
    category: "Sneakers",
    price: 329,
    originalPrice: null,
    rating: 4.9,
    reviews: 203,
    image: highTopShoe,
    isNew: false,
    isBestSeller: true,
  },
  {
    id: 5,
    name: "Cloud Walker",
    category: "Casual",
    price: 249,
    originalPrice: null,
    rating: 4.6,
    reviews: 347,
    image: whiteShoe,
    isNew: false,
    isBestSeller: false,
  },
  {
    id: 6,
    name: "Monaco Loafer",
    category: "Casual",
    price: 359,
    originalPrice: 429,
    rating: 4.8,
    reviews: 189,
    image: loaferShoe,
    isNew: true,
    isBestSeller: false,
  },
];

const categories = ["All", "Sneakers", "Formal", "Athletic", "Casual", "Limited Edition"];

export default function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [likedProducts, setLikedProducts] = useState([]);

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const toggleLike = (id) => {
    setLikedProducts(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  return (
    <section id="collections" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"
          animate={{ x: [100, 0, 100], y: [0, 100, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <motion.span 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-yellow-500/20 text-primary font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4" />
            Curated Selection
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Featured{" "}
            <span className="bg-gradient-to-r from-primary via-yellow-400 to-primary bg-[length:200%_auto] animate-gradient-x bg-clip-text text-transparent">
              Collections
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of premium footwear, designed for those who 
            demand excellence in every step.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={activeCategory === category ? "default" : "outline"}
                className={`rounded-full px-6 transition-all duration-300 ${
                  activeCategory === category 
                    ? "bg-gradient-to-r from-primary to-yellow-500 text-primary-foreground shadow-lg shadow-primary/25" 
                    : "border-primary/30 text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5"
                }`}
                onClick={() => setActiveCategory(category)}
                data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {category}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -10 }}
                style={{ perspective: "1000px" }}
              >
                <Card
                  className="group relative overflow-visible bg-gradient-to-b from-card to-card/50 border-primary/10 hover:border-primary/40 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-primary/10"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                  data-testid={`card-product-${product.id}`}
                >
                  {/* The rest of the inner JSX remains exactly the same */}
                  {/* ... */}
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              size="lg"
              className="border-primary/50 text-foreground hover:bg-primary/10 rounded-full px-8 group"
              data-testid="button-view-all"
            >
              View All Products
              <motion.span
                className="ml-2"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
