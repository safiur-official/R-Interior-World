import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutImage from "@/assets/about-preview.jpg";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "200+", label: "Projects Completed" },
  { value: "50+", label: "Design Awards" },
];

export const AboutPreview = () => {
  return (
    <section className="section-padding">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src={aboutImage}
                alt="Interior design studio"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/10 rounded-lg -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-4">
              About Us
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">
              Creating Spaces That
              <br />
              <span className="italic">Inspire Living</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At R Interior World, we believe that exceptional design has the power to
              transform not just spaces, but lives. For over 15 years, we've been
              crafting interiors that seamlessly blend functionality with
              aesthetic beauty.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Our team of passionate designers brings together diverse expertise
              in architecture, art, and craftsmanship to deliver spaces that are
              uniquely yours—timeless, elegant, and deeply personal.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                >
                  <p className="font-display text-3xl md:text-4xl text-accent mb-1">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <Button asChild variant="premium" size="lg">
              <Link to="/about" className="group">
                Learn More About Us
                <ArrowRight
                  size={16}
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
