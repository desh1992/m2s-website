"use client";

import { motion } from "framer-motion";
import { Globe } from "@/components/ui/globe";
import { Building2, MapPin } from "lucide-react";

const indiaClients = [
  "Wipro",
  "Aeries Global Technologies", 
  "Apexion",
  "Experion",
  "Toshiba",
  "Bosch",
  "Tech Mahindra"
];

const usClients = [
  "Cyquent",
  "Maryland Health Department",
  "Tech Mahindra",
  "Apple",
  "Johns Hopkins",
  "Cisco",
  "Positive Edge"
];

export function EsteemedClientsGlobe() {
  return (
    <section className="relative py-20 bg-gray-50 dark:bg-neutral-900 overflow-hidden">
      {/* Globe Background - Full Height */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 dark:opacity-10">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* India Clients */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="text-center lg:text-right">
              <div className="flex items-center justify-center lg:justify-end mb-6">
                <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-2" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  India & Global
                </h3>
              </div>
              <div className="space-y-3">
                {indiaClients.map((client, index) => (
                  <motion.div
                    key={client}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white/95 dark:bg-neutral-800/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
                  >
                    <p className="text-gray-800 dark:text-gray-200 font-medium">
                      {client}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
            className="lg:col-span-1 flex justify-center"
          >
            <div className="relative flex size-full max-w-lg items-end justify-center h-[550px]">
              <Globe />
            </div>
          </motion.div>

          {/* US Clients */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <Building2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-2" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  United States & North America
                </h3>
              </div>
              <div className="space-y-3">
                {usClients.map((client, index) => (
                  <motion.div
                    key={client}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white/95 dark:bg-neutral-800/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
                  >
                    <p className="text-gray-800 dark:text-gray-200 font-medium">
                      {client}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
