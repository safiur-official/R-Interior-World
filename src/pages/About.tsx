import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Heart, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import aboutHero from "@/assets/about-preview.jpg";
import project1 from "@/assets/project-1.jpg";

const values = [
  {
    icon: Sparkles,
    title: "Excellence",
    description: "We pursue perfection in every detail, ensuring each project exceeds expectations.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our love for design drives us to create spaces that inspire and transform lives.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe the best designs emerge from true partnership with our clients.",
  },
  {
    icon: Award,
    title: "Innovation",
    description: "Blending timeless principles with contemporary solutions for unique results.",
  },
];

const team = [
  { name: "Alexandra Chen", role: "Principal Designer", image: project1 },
  { name: "Marcus Webb", role: "Creative Director", image: aboutHero },
  { name: "Sofia Martinez", role: "Senior Designer", image: project1 },
];

const About = () => {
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
              About Éleva
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl mb-6"
            >
              Crafting Timeless
              <br />
              <span className="italic">Interior Experiences</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg md:text-xl leading-relaxed"
            >
              For over 15 years, R Interior World has been at the forefront of luxury interior design, 
              transforming spaces into extraordinary experiences that reflect our clients' 
              unique personalities and lifestyles.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="pb-20">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-[21/9] rounded-lg overflow-hidden"
          >
            <img
              src={aboutHero}
              alt="Éleva design studio"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-card">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-4">
                Our Story
              </p>
              <h2 className="font-display text-3xl md:text-4xl mb-6">
                Where Vision Becomes Reality
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2009 by SK Firoj Hossein, R Interior World was born from a simple yet 
                powerful vision: to create interiors that don't just look beautiful, 
                but feel like home from the very first moment.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                What started as a boutique design studio has grown into an award-winning 
                firm with a portfolio spanning luxury residences, boutique hotels, and 
                innovative commercial spaces across the globe.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, our team of talented designers continues to push the boundaries 
                of interior design, blending timeless elegance with contemporary innovation 
                to create spaces that stand the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-4">
              Our Values
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl">
              What Drives Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon size={28} className="text-accent" />
                </div>
                <h3 className="font-display text-xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-secondary">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-4">
              Our Team
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">
              Meet the Creatives
            </h2>
            <p className="text-muted-foreground text-lg">
              A talented team of designers, architects, and craftspeople dedicated to 
              bringing your vision to life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group"
              >
                <div className="image-hover aspect-[3/4] rounded-lg overflow-hidden mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-xl mb-1">{member.name}</h3>
                <p className="text-accent">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-luxury text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
              Let's create something extraordinary together. Share your vision with us.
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

export default About;
