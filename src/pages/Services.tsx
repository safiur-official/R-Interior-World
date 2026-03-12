import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Home, 
  Building2, 
  ChefHat, 
  Briefcase,
  Palette,
  Lightbulb,
  Ruler,
  Hammer
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import project1 from "@/assets/project-1.jpg";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description: "Transform your home into a sanctuary that reflects your personality and lifestyle. From complete renovations to room refreshes, we create living spaces that inspire.",
    features: ["Full Home Design", "Room Redesign", "Color Consultation", "Furniture Selection"],
    image: project1,
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    description: "Create inspiring environments that boost productivity and leave lasting impressions. We design retail stores, restaurants, hotels, and hospitality venues.",
    features: ["Retail Design", "Restaurant Interiors", "Hotel Design", "Hospitality Venues"],
    image: project1,
  },
  {
    icon: ChefHat,
    title: "Modular Kitchens",
    description: "Functional elegance meets culinary excellence. We design kitchens that are as beautiful as they are practical, optimizing every inch of space.",
    features: ["Custom Cabinetry", "Layout Optimization", "Appliance Integration", "Storage Solutions"],
    image: project1,
  },
  {
    icon: Briefcase,
    title: "Office Interiors",
    description: "Strategic workspace design that enhances collaboration, creativity, and corporate culture. From startups to corporate headquarters.",
    features: ["Open Plan Design", "Private Offices", "Meeting Rooms", "Break Areas"],
    image: project1,
  },
];

const process = [
  {
    icon: Lightbulb,
    step: "01",
    title: "Discovery",
    description: "We begin with an in-depth consultation to understand your vision, lifestyle, and requirements.",
  },
  {
    icon: Palette,
    step: "02",
    title: "Concept Design",
    description: "Our team develops comprehensive design concepts, including mood boards, color palettes, and spatial layouts.",
  },
  {
    icon: Ruler,
    step: "03",
    title: "Design Development",
    description: "We refine the chosen concept with detailed drawings, material selections, and furniture specifications.",
  },
  {
    icon: Hammer,
    step: "04",
    title: "Implementation",
    description: "We oversee every aspect of the project, ensuring flawless execution from procurement to installation.",
  },
];

const Services = () => {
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
              Our Services
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl mb-6"
            >
              Comprehensive Design
              <br />
              <span className="italic">Solutions</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg md:text-xl leading-relaxed"
            >
              From concept to completion, we offer end-to-end interior design services 
              tailored to your unique vision and requirements.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20">
        <div className="container-luxury">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                    <service.icon size={28} className="text-accent" />
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-4 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="premium-outline">
                    <Link to="/contact" className="group">
                      Get Started
                      <ArrowRight
                        size={16}
                        className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </Button>
                </div>
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="image-hover aspect-[4/3] rounded-lg overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-4">
              Our Process
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-6">
              How We Work
            </h2>
            <p className="text-primary-foreground/70 text-lg">
              A proven design process that ensures exceptional results every time.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <span className="font-display text-6xl text-accent/20 absolute -top-4 -left-2">
                  {step.step}
                </span>
                <div className="relative pt-12">
                  <div className="w-12 h-12 rounded-lg bg-primary-foreground/10 flex items-center justify-center mb-4">
                    <step.icon size={24} className="text-accent" />
                  </div>
                  <h3 className="font-display text-xl mb-3">{step.title}</h3>
                  <p className="text-primary-foreground/70">{step.description}</p>
                </div>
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
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
              Schedule a consultation to discuss your project and discover how we can 
              bring your vision to life.
            </p>
            <Button asChild variant="premium" size="xl">
              <Link to="/contact" className="group">
                Schedule Consultation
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

export default Services;
