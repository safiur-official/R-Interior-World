import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import heroImage from "@/assets/hero-interior.jpg";
import aboutImage from "@/assets/about-preview.jpg";

const categories = ["All", "Residential", "Commercial", "Hospitality"];

const projects = [
  {
    id: 1,
    title: "The Madison Residence",
    category: "Residential",
    location: "New York, NY",
    year: "2024",
    image: project1,
    description: "A harmonious blend of modern luxury and timeless elegance",
  },
  {
    id: 2,
    title: "Artisan Coffee House",
    category: "Commercial",
    location: "Brooklyn, NY",
    year: "2024",
    image: project2,
    description: "Warm, inviting atmosphere with industrial undertones",
  },
  {
    id: 3,
    title: "Skyline Penthouse",
    category: "Residential",
    location: "Manhattan, NY",
    year: "2023",
    image: project3,
    description: "Contemporary sophistication with panoramic city views",
  },
  {
    id: 4,
    title: "The Artisan Hotel",
    category: "Hospitality",
    location: "Miami, FL",
    year: "2023",
    image: heroImage,
    description: "Boutique luxury with coastal Mediterranean influences",
  },
  {
    id: 5,
    title: "Studio Loft",
    category: "Residential",
    location: "Los Angeles, CA",
    year: "2023",
    image: aboutImage,
    description: "Industrial chic meets California casual",
  },
  {
    id: 6,
    title: "Zen Restaurant",
    category: "Commercial",
    location: "San Francisco, CA",
    year: "2022",
    image: project1,
    description: "Minimalist Japanese aesthetics with modern comfort",
  },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container-luxury">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-4"
            >
              Our Portfolio
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl mb-6"
            >
              Featured
              <br />
              <span className="italic">Projects</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg md:text-xl leading-relaxed"
            >
              Explore our portfolio of award-winning interior design projects, 
              each one a unique reflection of our clients' vision and lifestyle.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-12">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-body tracking-wide transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20">
        <div className="container-luxury">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group cursor-pointer"
                >
                  <div className="image-hover relative aspect-[4/5] rounded-lg overflow-hidden mb-6">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-14 h-14 bg-background rounded-full flex items-center justify-center">
                        <ArrowUpRight size={24} className="text-foreground" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-accent text-sm tracking-wide uppercase">
                        {project.category}
                      </span>
                      <span className="text-muted-foreground text-sm">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl mb-2 group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {project.location}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-card">
        <div className="container-luxury text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">
              Like What You See?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
              Your dream space could be next in our portfolio. Let's discuss your project.
            </p>
            <Button asChild variant="premium" size="xl">
              <Link to="/contact" className="group">
                Start Your Project
                <ArrowRight
                  size={18}
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
