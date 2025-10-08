"use client";

import { MainNav } from "@/components/navigation/main-nav"
import { Footer } from "@/components/sections/footer"
import { ContactSection } from "@/components/sections/contact-section"
import { WorldMap } from "@/components/ui/map"
import { EsteemedClientsGlobe } from "@/components/sections/esteemed-clients-globe"
import { AnimatedGradient } from "@/components/ui/animated-gradient-with-svg"
import { LeadershipTestimonials, LeadershipTestimonialsMirrored } from "@/components/ui/testimonial"
import { motion } from "framer-motion"
import { MapPin, Users, Award, Building2, Globe } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <MainNav />
      
      {/* About Content */}
      <section className="py-20 bg-gray-50 dark:bg-neutral-900">
        <div className="container mx-auto px-4 md:px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              WHO WE ARE
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-8">
              How We Got Here
            </h2>
          </div>

          {/* Content */}
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-400 leading-relaxed">
              <p className="text-xl mb-8">
                We're a young and talented group of entrepreneurs and engineers with a groundbreaking idea that we hope will contribute towards a better tomorrow. We provide smart solutions for companies of all sizes and pride ourselves on our unparalleled, dedicated service.
              </p>
              
              <p className="text-xl mb-8">
                At M2S Tech Solutions, we believe that the right understanding and technological edge can lead companies towards a successful future. We always seek valuable feedback from our clients in order to learn and evolve. Contact us today to set up a meeting with one of our sales representatives or request a demo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Section */}
      <section className="py-20 bg-white dark:bg-neutral-950">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Global Presence
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Strategic locations across the globe to serve our clients with excellence and local expertise.
            </p>
          </motion.div>

          {/* Interactive World Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <WorldMap
              dots={[
                {
                  start: {
                    lat: 12.9716,
                    lng: 77.5946,
                    label: "Bangalore"
                  },
                  end: {
                    lat: 38.9072,
                    lng: -77.0369,
                    label: "Virginia"
                  }
                },
                {
                  start: {
                    lat: 12.9716,
                    lng: 77.5946,
                    label: "Bangalore"
                  },
                  end: {
                    lat: 19.4326,
                    lng: -99.1332,
                    label: "Mexico City"
                  }
                },
                {
                  start: {
                    lat: 12.9716,
                    lng: 77.5946,
                    label: "Bangalore"
                  },
                  end: {
                    lat: 51.5074,
                    lng: -0.1278,
                    label: "London"
                  }
                },
                {
                  start: {
                    lat: 38.9072,
                    lng: -77.0369,
                    label: "Virginia"
                  },
                  end: {
                    lat: 25.2048,
                    lng: 55.2708,
                    label: "Dubai"
                  }
                },
                {
                  start: {
                    lat: 12.9716,
                    lng: 77.5946,
                    label: "Bangalore"
                  },
                  end: {
                    lat: 1.3521,
                    lng: 103.8198,
                    label: "Singapore"
                  }
                },
                {
                  start: {
                    lat: 12.9716,
                    lng: 77.5946,
                    label: "Bangalore"
                  },
                  end: {
                    lat: 51.2538,
                    lng: -90.0,
                    label: "Ontario"
                  }
                },
                {
                  start: {
                    lat: 38.9072,
                    lng: -77.0369,
                    label: "Virginia"
                  },
                  end: {
                    lat: 51.2538,
                    lng: -90.0,
                    label: "Ontario"
                  }
                }
              ]}
              lineColor="#3B82F6"
              showLabels={true}
              animationDuration={2}
              loop={true}
            />
          </motion.div>

          {/* Office Locations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 overflow-hidden">
            {[
              {
                location: "India Operations Centre",
                city: "Bangalore",
                description: "Serving clients across India with operational excellence",
                colors: ["#3B82F6", "#60A5FA", "#93C5FD"]
              },
              {
                location: "U.S. Operations Centre",
                city: "Virginia",
                description: "Strategic leadership and global technology delivery",
                colors: ["#8B5CF6", "#A78BFA", "#C4B5FD"]
              },
              {
                location: "Mexico & Canada",
                city: "North America",
                description: "Nearshore workforce programs for North America",
                colors: ["#10B981", "#34D399", "#6EE7B7"]
              },
              {
                location: "UK, Middle East & APAC",
                city: "Global",
                description: "Enterprise technology and consulting recruitment",
                colors: ["#F59E0B", "#FBBF24", "#FCD34D"]
              }
            ].map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden bg-background dark:bg-background/50 p-8 text-left border-r border-b border-gray-200 dark:border-gray-700 last:border-r-0 flex flex-col justify-between min-h-[240px]"
              >
                <AnimatedGradient colors={office.colors} speed={0.05} blur="medium" />
                <div className="relative z-10 text-foreground backdrop-blur-sm flex flex-col justify-between h-full">
                  {/* Title and Subtitle at the top */}
                  <div className="flex flex-col items-start justify-start">
                    <h3 className="text-2xl tracking-tight text-foreground mb-1">
                      {office.location}
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      {office.city}
                    </p>
                  </div>
                  
                  {/* Description at the bottom */}
                  <p className="text-muted-foreground text-lg">
                    {office.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16 pt-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Leadership Team
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Meet the visionary leaders driving M2S Tech Solutions forward with over 50 years of combined experience.
            </p>
          </motion.div>
        </div>
        <LeadershipTestimonials />
        <LeadershipTestimonialsMirrored />
      </section>

      {/* Esteemed Clients Globe Section */}
      <EsteemedClientsGlobe />

      {/* Contact Form */}
      <ContactSection />
      
      <Footer />
    </div>
  )
}
