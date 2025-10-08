"use client";

import { motion } from "framer-motion";
import { Globe } from "@/components/ui/globe";
import { Building2, MapPin } from "lucide-react";

const indiaClients = [
  { name: "Wipro", logo: "/wipro.jpg" },
  { name: "Aeries Global Technologies", logo: "/aeries.jpg" }, 
  { name: "Apexion", logo: "/apexion.jpg" },
  { name: "Experion", logo: "/experian.jpg" },
  { name: "Toshiba", logo: "/toshiba.jpg" },
  { name: "Bosch", logo: "/bosch.jpg" },
  { name: "Tech Mahindra", logo: "/tech-mahindra.jpg" }
];

const usClients = [
  { name: "Cyquent", logo: "/cyquent.jpg" },
  { name: "Maryland Health Department", logo: "/MDH.jpg" },
  { name: "Tech Mahindra", logo: "/tech-mahindra.jpg" },
  { name: "Apple", logo: "/apple.jpg" },
  { name: "Johns Hopkins", logo: "/john-hopkins.jpg" },
  { name: "Cisco", logo: "/cisco.jpg" },
  { name: "Positive Edge", logo: "/positive-edge.jpg" }
];

export function EsteemedClientsGlobe() {
  return (
    <section className="relative py-20 bg-gray-50 dark:bg-neutral-900 overflow-hidden">
      {/* Globe Background - Full Height */}
      <div className="absolute inset-0 flex items-center justify-center opacity-100 dark:opacity-100">
        <div className="relative w-[1400px] h-[1400px] min-h-full">
          <Globe className="w-full h-full" />
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Global Clients
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Trusted by leading organizations worldwide. Our partnerships reflect the confidence global enterprises have in M2S Tech Solutions' ability to deliver with precision, speed, and integrity.
          </p>
        </motion.div>

        {/* Arc Layout Around Globe */}
        <div className="relative w-full h-[600px] flex items-center justify-center">

          {/* Left Side - India Clients (Custom Manual Positioning) */}
          <div className="absolute left-0 top-0 w-1/2 h-full">
            <div className="relative w-full h-full">
              {indiaClients.map((client, index) => {
                // Custom manual positions for India clients
                const positions = [
                  { left: "calc(75% - 80px)", top: "calc(58% - 160px)" },   // Wipro
                  { left: "calc(65% - 100px)", top: "calc(62% - 80px)" },   // Aeries
                  { left: "calc(58% - 100px)", top: "calc(56% + 80px)" },   // Apexion
                  { left: "calc(56% - 80px)", top: "calc(65% + 160px)" },   // Experian
                  { left: "calc(65% - 140px)", top: "calc(50% - 140px)" },  // Toshiba
                  { left: "calc(55% - 160px)", top: "calc(61% - 60px)" },   // Bosch
                  { left: "calc(50% - 160px)", top: "calc(71% + 60px)" },   // Tech Mahindra
                ];
                
                const pos = positions[index] || { left: "calc(50% - 100px)", top: "calc(50% + 0px)" };
                
                return (
                  <motion.div
                    key={client.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="absolute bg-white/95 dark:bg-neutral-800/95 backdrop-blur-sm p-3 rounded-full shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden z-10"
                    style={{
                      left: pos.left,
                      top: pos.top,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="h-24 w-auto max-w-[280px] object-contain"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder-logo.png";
                      }}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Side - US Clients (Custom Manual Positioning) */}
          <div className="absolute right-0 top-0 w-1/2 h-full">
            <div className="relative w-full h-full">
              {usClients.map((client, index) => {
                // Custom manual positions for US clients
                const positions = [
                  { left: "calc(8% + 80px)", top: "calc(58% - 160px)" },   // Cyquent
                  { left: "calc(18% + 100px)", top: "calc(62% - 80px)" },  // Maryland Health Department
                  { left: "calc(25% + 100px)", top: "calc(56% + 80px)" },  // Tech Mahindra
                  { left: "calc(27% + 80px)", top: "calc(65% + 160px)" },  // Apple
                  { left: "calc(18% + 140px)", top: "calc(51% - 140px)" }, // Johns Hopkins
                  { left: "calc(28% + 160px)", top: "calc(61% - 60px)" },  // Cisco
                  { left: "calc(33% + 160px)", top: "calc(72% + 60px)" },  // Positive Edge
                ];
                
                const pos = positions[index] || { left: "calc(50% + 100px)", top: "calc(50% + 0px)" };
                
                return (
                  <motion.div
                    key={client.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="absolute bg-white/95 dark:bg-neutral-800/95 backdrop-blur-sm p-3 rounded-full shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden z-10"
                    style={{
                      left: pos.left,
                      top: pos.top,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="h-24 w-auto max-w-[280px] object-contain"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder-logo.png";
                      }}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Section Headers - Large Background Titles */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="absolute top-1/2 left-8 transform -translate-y-1/2 z-0"
          >
            <div className="flex flex-col space-y-2">
              <h3 className="text-2xl font-bold text-gray-400 dark:text-gray-600 select-none pointer-events-none font-serif">
                India
              </h3>
              <h3 className="text-2xl font-bold text-gray-400 dark:text-gray-600 select-none pointer-events-none font-serif">
                &
              </h3>
              <h3 className="text-2xl font-bold text-gray-400 dark:text-gray-600 select-none pointer-events-none font-serif">
                Global
              </h3>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="absolute top-1/2 right-8 transform -translate-y-1/2 z-0"
          >
            <div className="flex flex-col space-y-2 text-right">
              <h3 className="text-2xl font-bold text-gray-400 dark:text-gray-600 select-none pointer-events-none font-serif">
                United States
              </h3>
              <h3 className="text-2xl font-bold text-gray-400 dark:text-gray-600 select-none pointer-events-none font-serif">
                &
              </h3>
              <h3 className="text-2xl font-bold text-gray-400 dark:text-gray-600 select-none pointer-events-none font-serif">
                North America
              </h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
