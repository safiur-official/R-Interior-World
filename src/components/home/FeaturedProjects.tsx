import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    id: 1,
    title: "The Madison Residence",
    category: "Residential",
    image: project1,
    description: "A harmonious blend of modern luxury and timeless elegance",
  },
  {
    id: 2,
    title: "Artisan Coffee House",
    category: "Commercial",
    image: project2,
    description: "Warm, inviting atmosphere with industrial undertones",
  },
  {
    id: 3,
    title: "Skyline Penthouse",
    category: "Residential",
    image: project3,
    description: "Contemporary sophistication with panoramic city views",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export const FeaturedProjects = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-luxury">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-4">
              Portfolio
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl">
              Featured Projects
            </h2>
          </div>
          <Button asChild variant="premium-outline" className="mt-6 md:mt-0">
            <Link to="/projects" className="group">
              View All Projects
              <ArrowRight
                size={16}
                className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Button>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.article
              key={project.id}
              variants={itemVariants}
              className="group"
            >
              <Link to="/projects" className="block">
                <div className="image-hover relative aspect-[4/5] rounded-lg overflow-hidden mb-6">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="absolute top-4 right-4 w-12 h-12 bg-background rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <ArrowUpRight size={20} className="text-foreground" />
                  </motion.div>
                </div>
                <div>
                  <p className="text-accent text-sm tracking-wide uppercase mb-2">
                    {project.category}
                  </p>
                  <h3 className="font-display text-xl md:text-2xl mb-2 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
