import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Truck, Package, Clock, Shield, ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import dhlLogo from "@/assets/dhl-logo.svg";
import fedexLogo from "@/assets/fedex-logo.svg";
import aramexLogo from "@/assets/aramex-logo.svg";
import upsLogo from "@/assets/ups-logo.svg";

interface AnimatedTextCycleProps {
  words: string[];
  interval?: number;
  className?: string;
}

const AnimatedTextCycle: React.FC<AnimatedTextCycleProps> = ({
  words,
  interval = 3000,
  className = "",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, interval);

    return () => clearInterval(timer);
  }, [interval, words.length]);

  const containerVariants = {
    hidden: { 
      y: -20,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
      }
    },
    exit: { 
      y: 20,
      opacity: 0,
      transition: { 
        duration: 0.3,
      }
    },
  };

  return (
    <motion.span 
      className="relative inline-block"
      animate={{ 
        transition: { 
          type: "spring",
          stiffness: 150,
          damping: 15,
          mass: 1.2,
        }
      }}
    >
      <motion.span
        key={currentIndex}
        className={`inline-block font-bold ${className}`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        style={{ whiteSpace: "nowrap" }}
      >
        {words[currentIndex]}
      </motion.span>
    </motion.span>
  );
};

interface PostaDropHeroProps {
  companyName?: string;
  headline?: string;
  subtext?: string;
  className?: string;
}

const PostaDropHero: React.FC<PostaDropHeroProps> = ({
  companyName = "PostaDrop",
  headline = "Courier Service",
  subtext = "Professional document delivery across UAE. Fast delivery, secure handling, and real-time tracking for your important documents.",
  className,
}) => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0.6]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.95]);
  const [menuState, setMenuState] = useState(false);
  const [fromDropdown, setFromDropdown] = useState(false);
  const [toDropdown, setToDropdown] = useState(false);
  const [selectedFrom, setSelectedFrom] = useState("");
  const [selectedTo, setSelectedTo] = useState("");
  const navigate = useNavigate();

  const deliveryWords = ["Fast", "Reliable", "Secure", "Express"];

  const uaeCities = [
    "Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"
  ];

  const countries = [
    { name: "Pakistan", slug: "pakistan" },
    { name: "India", slug: "india" }
  ];

  const partners = [
    {
      name: "DHL",
      logo: dhlLogo,
      alt: "DHL logo"
    },
    {
      name: "FEDEX",
      logo: fedexLogo,
      alt: "FedEx logo"
    },
    {
      name: "ARAMEX",
      logo: aramexLogo,
      alt: "Aramex logo"
    },
    {
      name: "UPS",
      logo: upsLogo,
      alt: "UPS logo"
    }
  ];

  const handleGetPrice = () => {
    if (selectedFrom && selectedTo) {
      const country = countries.find(c => c.name === selectedTo);
      if (country) {
        navigate(`/pricing/${country.slug}?from=${encodeURIComponent(selectedFrom)}&to=${encodeURIComponent(selectedTo)}`);
      }
    }
  };

  const particles = Array.from({ length: 5 }).map((_, index) => (
    <motion.div
      key={index}
      className="absolute w-2 h-2 bg-primary/30 rounded-full"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0.5, 1.2, 0.5],
        x: Math.random() * 200 - 100,
        y: Math.random() * 200 - 100,
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        delay: index * 1.5,
        ease: "easeInOut",
      }}
    />
  ));

  return (
    <div className={cn("min-h-screen bg-background", className)}>
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Package className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold text-primary">{companyName}</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">Services</a>
              <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" size="sm">Login</Button>
              <Button variant="hero" size="sm">Get Quote</Button>
            </div>

            <button
              onClick={() => setMenuState(!menuState)}
              className="md:hidden p-2"
            >
              {menuState ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <motion.section
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-subtle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 z-10 pointer-events-none">{particles}</div>
        
        <motion.div
          className="relative z-20 container mx-auto px-6 text-center"
          style={{ opacity, scale }}
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Truck className="w-4 h-4 mr-2" />
              Trusted by 10,000+ customers
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 text-foreground"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <AnimatedTextCycle 
              words={deliveryWords} 
              className="text-secondary-glow"
            />
            <br />
            Document {headline}
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {subtext}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {/* From Dropdown */}
            <div className="relative">
              <Button
                variant="hero"
                size="lg"
                className="px-8 py-4 text-lg min-w-[200px] justify-between"
                onClick={() => setFromDropdown(!fromDropdown)}
              >
                <span>{selectedFrom || "From (UAE Cities)"}</span>
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              {fromDropdown && (
                <div className="absolute top-full left-0 mt-2 w-full bg-background border border-border rounded-md shadow-elegant z-50 max-h-60 overflow-y-auto">
                  {uaeCities.map((city) => (
                    <button
                      key={city}
                      className="w-full px-4 py-2 text-left hover:bg-accent text-foreground transition-colors"
                      onClick={() => {
                        setSelectedFrom(city);
                        setFromDropdown(false);
                      }}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* To Dropdown */}
            <div className="relative">
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-4 text-lg border-2 min-w-[200px] justify-between"
                onClick={() => setToDropdown(!toDropdown)}
              >
                <span>{selectedTo || "To (Countries)"}</span>
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              {toDropdown && (
                <div className="absolute top-full left-0 mt-2 w-full bg-background border border-border rounded-md shadow-elegant z-50 max-h-60 overflow-y-auto">
                  {countries.map((country) => (
                    <button
                      key={country.slug}
                      className="w-full px-4 py-2 text-left hover:bg-accent text-foreground transition-colors"
                      onClick={() => {
                        setSelectedTo(country.name);
                        setToDropdown(false);
                      }}
                    >
                      {country.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Button
              variant="secondary"
              size="lg"
              className="px-8 py-4 text-lg"
              onClick={handleGetPrice}
              disabled={!selectedFrom || !selectedTo}
            >
              Get Price
            </Button>
          </motion.div>

          {/* Business Network Partners */}
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <motion.h3
              className="text-2xl font-semibold text-center text-foreground mb-8"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              Carriers We Ship With
            </motion.h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              {partners.map((partner, index) => (
                <motion.div
                  key={partner.name}
                  className="flex items-center justify-center p-6 bg-card/30 backdrop-blur-sm rounded-lg border border-border hover:bg-card/50 transition-all duration-300"
                  whileHover={{ y: -2, scale: 1.05 }}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                >
                  <img
                    src={partner.logo}
                    alt={partner.alt}
                    className="max-h-12 w-auto object-contain filter brightness-100 dark:brightness-100 opacity-70 hover:opacity-100 transition-opacity"
                  />
                </motion.div>
              ))}
            </div>
            <motion.p
              className="text-center text-muted-foreground mt-6 text-sm"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.6 }}
            >
              Your documents travel with these established carriers. Logos are trademarks of their owners. PostaDrop is an independent shipping service and is not affiliated with or endorsed by them.
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 z-10 pointer-events-none" />
      </motion.section>
    </div>
  );
};

export default PostaDropHero;