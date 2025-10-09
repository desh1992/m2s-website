import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// --- Helper Components & Data ---

// Leadership team data adapted for testimonials
const leadershipTeam = [
  {
    quote:
      "Neelima M., an IIM alumna with over 25 years of experience, is a recognized leader in Talent Acquisition and Operational Governance. As Founder, Director, and Head of Operations, she leads the India Operations Centre, embedding operational excellence, best practices, and people-centric leadership into every client engagement. Neelima has been instrumental in shaping MBB, Big 4, and Fortune 500 leadership hiring programs, making M2S a trusted partner for executive and technical talent worldwide.",
    name: "Neelima M.",
    designation: "Founder, Director & Head of Operations",
    email: "Neelima.m@m2stechsol.com",
    phone: "+1 (703) 810-3731",
    phone2: "+91-9742961680",
    src: "/neelima_m2s.jpg",
    backgroundSrc: "/image-mesh-gradient.png",
  },
  {
    quote:
      "Shashank, Co-Founder and President, is a born entrepreneur and technology visionary with over 25 years of experience in digital innovation, technology excellence, and strategic workforce delivery. Based out of the U.S. Operations Centre in Virginia, Shashank leads global technology initiatives, recruitment innovation, and process enhancement programs, ensuring M2S remains at the forefront of data-driven and tech-enabled recruitment solutions.",
    name: "Shashank Davanagere",
    designation: "Founder, President & Head of Technology Excellence",
    email: "Shashank.d@m2stechsol.com",
    phone: "+1 (337) 781-6769",
    src: "/image-mesh-gradient (1).png",
    backgroundSrc: "/image-mesh-gradient (1).png",
  },
  {
    quote:
      "Together, Neelima and Shashank bring over 50 years of combined experience, guiding M2S Tech Solutions with vision, operational rigor, and global impact. Their leadership has made M2S a trusted partner for executive and technical talent worldwide, serving clients across multiple continents with exceptional results.",
    name: "Leadership Team",
    designation: "50+ Years Combined Experience",
    src: "/image-mesh-gradient (2).png",
    backgroundSrc: "/image-mesh-gradient (2).png",
  },
];

// Second row leadership team data for mirrored component
const leadershipTeamMirrored = [
  {
    quote:
      "Shashank, Co-Founder and President, is a born entrepreneur and technology visionary with over 25 years of experience in digital innovation, technology excellence, and strategic workforce delivery. Based out of the U.S. Operations Centre in Virginia, Shashank leads global technology initiatives, recruitment innovation, and process enhancement programs, ensuring M2S remains at the forefront of data-driven and tech-enabled recruitment solutions.",
    name: "Shashank Davanagere",
    designation: "Founder, President & Head of Technology Excellence",
    email: "Shashank.d@m2stechsol.com",
    phone: "+1 (337) 781-6769",
    src: "/image-mesh-gradient (1).png",
    backgroundSrc: "/image-mesh-gradient (1).png",
  },
  {
    quote:
      "Neelima M., an IIM alumna with over 25 years of experience, is a recognized leader in Talent Acquisition and Operational Governance. As Founder, Director, and Head of Operations, she leads the India Operations Centre, embedding operational excellence, best practices, and people-centric leadership into every client engagement. Neelima has been instrumental in shaping MBB, Big 4, and Fortune 500 leadership hiring programs, making M2S a trusted partner for executive and technical talent worldwide.",
    name: "Neelima M.",
    designation: "Founder, Director & Head of Operations",
    email: "Neelima.m@m2stechsol.com",
    phone: "+1 (703) 810-3731",
    phone2: "+91-9742961680",
    src: "/neelima_m2s.jpg",
    backgroundSrc: "/image-mesh-gradient.png",
  },
  {
    quote:
      "Together, Neelima and Shashank bring over 50 years of combined experience, guiding M2S Tech Solutions with vision, operational rigor, and global impact. Their leadership has made M2S a trusted partner for executive and technical talent worldwide, serving clients across multiple continents with exceptional results.",
    name: "Leadership Team",
    designation: "50+ Years Combined Experience",
    src: "/image-mesh-gradient (3).png",
    backgroundSrc: "/image-mesh-gradient (3).png",
  },
];

type LeadershipMember = {
  quote: string;
  name: string;
  designation: string;
  email?: string;
  phone?: string;
  phone2?: string;
  src: string;
  backgroundSrc: string;
};

// --- Main Animated Leadership Component ---
const AnimatedLeadership = ({
  members,
  autoplay = true,
}: {
  members: LeadershipMember[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);
  const [backgroundIndex, setBackgroundIndex] = useState(1);

  const handleNext = React.useCallback(() => {
    setActive((prev) => (prev + 1) % members.length);
  }, [members.length]);

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + members.length) % members.length);
  };

  // Auto-cycle background cards only
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setBackgroundIndex((prev) => (prev + 1) % members.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [autoplay, members.length]);

  const isActive = (index: number) => index === active;
  const isBackground = (index: number) => index === backgroundIndex;

  const randomRotate = () => `${Math.floor(Math.random() * 16) - 8}deg`;

  return (
    <div className="mx-auto max-w-sm px-4 py-8 font-sans antialiased md:max-w-7xl md:px-8 lg:px-12">
      <div className="relative grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-32">
        {/* Image Section */}
        <div className="flex items-center justify-center">
            <div className="relative h-80 w-full max-w-xs mb-6">
              <AnimatePresence>
                {members.map((member, index) => (
                  <motion.div
                    key={member.src}
                    initial={{ opacity: 0, scale: 0.9, y: 50, rotate: randomRotate() }}
                    animate={{
                      opacity: isActive(index) ? 1 : (isBackground(index) ? 0.3 : 0.1),
                      scale: isActive(index) ? 1 : 0.9,
                      y: isActive(index) ? 0 : 20,
                      zIndex: isActive(index) ? members.length : (isBackground(index) ? members.length - 1 : 1),
                      rotate: isActive(index) ? '0deg' : randomRotate(),
                    }}
                    exit={{ opacity: 0, scale: 0.9, y: -50 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute inset-0 origin-bottom"
                    style={{ perspective: '1000px' }}
                  >
                    <img
                      src={isActive(index) ? member.src : member.backgroundSrc}
                      alt={member.name}
                      width={500}
                      height={500}
                      draggable={false}
                      className="h-full w-full rounded-3xl object-cover shadow-2xl"
                      style={{
                        objectPosition: (isActive(index) && member.src === "/neelima_m2s.jpg") ? "top" : "center"
                      }}
                      onError={(e) => {
                        e.currentTarget.src = "/image-mesh-gradient.png";
                        e.currentTarget.onerror = null;
                      }}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
        </div>

        {/* Text Section */}
        <div className="flex flex-col justify-center py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col justify-between"
            >
                <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                        {members[active].name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        {members[active].designation}
                    </p>
                    <motion.p className="mt-8 text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
                        "{members[active].quote}"
                    </motion.p>
                    {(members[active].email || members[active].phone || members[active].phone2) && (
                      <div className="mt-6 flex flex-wrap items-center max-w-4xl gap-3">
                        {members[active].email && (
                          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                            {members[active].email}
                          </span>
                        )}
                        {members[active].phone && (
                          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                            {members[active].phone}
                          </span>
                        )}
                        {members[active].phone2 && (
                          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                            {members[active].phone2}
                          </span>
                        )}
                      </div>
                    )}
                </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// --- Mirrored Leadership Component ---
const AnimatedLeadershipMirrored = ({
  members,
  autoplay = true,
}: {
  members: LeadershipMember[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);
  const [backgroundIndex, setBackgroundIndex] = useState(1);

  const handleNext = React.useCallback(() => {
    setActive((prev) => (prev + 1) % members.length);
  }, [members.length]);

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + members.length) % members.length);
  };

  // Auto-cycle background cards only
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setBackgroundIndex((prev) => (prev + 1) % members.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [autoplay, members.length]);

  const isActive = (index: number) => index === active;
  const isBackground = (index: number) => index === backgroundIndex;

  const randomRotate = () => `${Math.floor(Math.random() * 16) - 8}deg`;

  return (
    <div className="mx-auto max-w-sm px-4 py-8 font-sans antialiased md:max-w-7xl md:px-8 lg:px-12">
      <div className="relative grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-32">
        {/* Text Section - Now on the left */}
        <div className="flex flex-col justify-center py-4 order-2 md:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col justify-between"
            >
                <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                        {members[active].name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        {members[active].designation}
                    </p>
                    <motion.p className="mt-8 text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
                        "{members[active].quote}"
                    </motion.p>
                    {(members[active].email || members[active].phone || members[active].phone2) && (
                      <div className="mt-6 flex flex-wrap items-center max-w-4xl gap-3">
                        {members[active].email && (
                          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                            {members[active].email}
                          </span>
                        )}
                        {members[active].phone && (
                          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                            {members[active].phone}
                          </span>
                        )}
                        {members[active].phone2 && (
                          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                            {members[active].phone2}
                          </span>
                        )}
                      </div>
                    )}
                </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Image Section - Now on the right */}
        <div className="flex items-center justify-center order-1 md:order-2">
            <div className="relative h-80 w-full max-w-xs mb-6">
              <AnimatePresence>
                {members.map((member, index) => (
                  <motion.div
                    key={member.src}
                    initial={{ opacity: 0, scale: 0.9, y: 50, rotate: randomRotate() }}
                    animate={{
                      opacity: isActive(index) ? 1 : (isBackground(index) ? 0.3 : 0.1),
                      scale: isActive(index) ? 1 : 0.9,
                      y: isActive(index) ? 0 : 20,
                      zIndex: isActive(index) ? members.length : (isBackground(index) ? members.length - 1 : 1),
                      rotate: isActive(index) ? '0deg' : randomRotate(),
                    }}
                    exit={{ opacity: 0, scale: 0.9, y: -50 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute inset-0 origin-bottom"
                    style={{ perspective: '1000px' }}
                  >
                    <img
                      src={isActive(index) ? member.src : member.backgroundSrc}
                      alt={member.name}
                      width={500}
                      height={500}
                      draggable={false}
                      className="h-full w-full rounded-3xl object-cover shadow-2xl"
                      style={{
                        objectPosition: (isActive(index) && member.src === "/neelima_m2s.jpg") ? "top" : "center"
                      }}
                      onError={(e) => {
                        e.currentTarget.src = "/image-mesh-gradient.png";
                        e.currentTarget.onerror = null;
                      }}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Component ---
export function LeadershipTestimonials() {
  return (
    <div className="relative flex min-h-[50vh] w-full items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-950">
        {/* Animated grid background with 10% opacity */}
        <style>
            {`
                @keyframes animate-grid {
                    0% { background-position: 0% 50%; }
                    100% { background-position: 100% 50%; }
                }
                .animated-grid {
                    width: 200%;
                    height: 200%;
                    /* Grid color for light and dark mode */
                    background-image: 
                        linear-gradient(to right, #e2e8f0 1px, transparent 1px), 
                        linear-gradient(to bottom, #e2e8f0 1px, transparent 1px);
                    background-size: 3rem 3rem;
                    animation: animate-grid 40s linear infinite alternate;
                }
                .dark .animated-grid {
                    background-image: 
                        linear-gradient(to right, #1e293b 1px, transparent 1px), 
                        linear-gradient(to bottom, #1e293b 1px, transparent 1px);
                }
            `}
        </style>
        <div className="animated-grid absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />
        
        {/* Content */}
        <div className="z-10">
            <AnimatedLeadership members={leadershipTeam} autoplay={true} />
        </div>
    </div>
  );
}

// --- Mirrored Component ---
export function LeadershipTestimonialsMirrored() {
  return (
    <div className="relative flex min-h-[50vh] w-full items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-950">
        {/* Animated grid background with 10% opacity */}
        <style>
            {`
                @keyframes animate-grid {
                    0% { background-position: 0% 50%; }
                    100% { background-position: 100% 50%; }
                }
                .animated-grid {
                    width: 200%;
                    height: 200%;
                    /* Grid color for light and dark mode */
                    background-image: 
                        linear-gradient(to right, #e2e8f0 1px, transparent 1px), 
                        linear-gradient(to bottom, #e2e8f0 1px, transparent 1px);
                    background-size: 3rem 3rem;
                    animation: animate-grid 40s linear infinite alternate;
                }
                .dark .animated-grid {
                    background-image: 
                        linear-gradient(to right, #1e293b 1px, transparent 1px), 
                        linear-gradient(to bottom, #1e293b 1px, transparent 1px);
                }
            `}
        </style>
        <div className="animated-grid absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />
        
        {/* Content */}
        <div className="z-10">
            <AnimatedLeadershipMirrored members={leadershipTeamMirrored} autoplay={true} />
        </div>
    </div>
  );
}
