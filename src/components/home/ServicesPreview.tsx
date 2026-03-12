import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Building2, ChefHat, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Transform your home into a sanctuary that reflects your personality and lifestyle with our bespoke residential design services.",
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    description:
      "Create inspiring work environments that boost productivity and leave lasting impressions on clients and employees alike.",
  },
  {
    icon: ChefHat,
    title: "Modular Kitchens",
    description:
      "Functional elegance meets culinary excellence. We design kitchens that are as beautiful as they are practical.",
  },
  {
    icon: Briefcase,
    title: "Office Interiors",
    description:
      "Strategic workspace design that enhances collaboration, creativity, and corporate culture.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export const ServicesPreview = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-luxury">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-4">
            What We Do
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg">
            From concept to completion, we offer comprehensive interior design
            solutions tailored to your unique vision and requirements.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group p-8 md:p-10 bg-background rounded-lg shadow-subtle hover:shadow-soft transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                <service.icon size={28} className="text-accent" />
              </div>
              <h3 className="font-display text-xl md:text-2xl mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button asChild variant="premium-outline" size="lg">
            <Link to="/services" className="group">
              Explore All Services
              <ArrowRight
                size={16}
                className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
