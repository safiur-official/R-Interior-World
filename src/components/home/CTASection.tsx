import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
  return (
    <section className="section-padding">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative bg-card rounded-2xl p-12 md:p-16 lg:p-20 text-center overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-accent/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-accent/5 rounded-full translate-x-1/4 translate-y-1/4" />

          <div className="relative">
            <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-4">
              Ready to Start?
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">
              Let's Create Something
              <br />
              <span className="italic">Extraordinary Together</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
              Every great space begins with a conversation. Share your vision with
              us, and let's bring your dream interior to life.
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};
