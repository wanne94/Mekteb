"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/contexts/LanguageContext";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function HowItWorksSection() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Color scheme za svaki korak
  const colorSchemes = {
    1: {
      gradient: "from-green-500 to-green-600",
      badge: "bg-green-100 text-green-700 border-green-300",
      border: "border-green-200",
      glow: "shadow-green-500/50",
      text: "text-green-600",
      progressBg: "bg-green-100",
      progressBar: "bg-green-500",
      checkmark: "text-green-500",
      ringGlow: "ring-green-400/30",
      iconBg: "bg-green-100",
    },
    2: {
      gradient: "from-blue-500 to-blue-600",
      badge: "bg-blue-100 text-blue-700 border-blue-300",
      border: "border-blue-200",
      glow: "shadow-blue-500/50",
      text: "text-blue-600",
      progressBg: "bg-blue-100",
      progressBar: "bg-blue-500",
      checkmark: "text-blue-500",
      ringGlow: "ring-blue-400/30",
      iconBg: "bg-blue-100",
    },
    3: {
      gradient: "from-purple-500 to-purple-600",
      badge: "bg-purple-100 text-purple-700 border-purple-300",
      border: "border-purple-200",
      glow: "shadow-purple-500/50",
      text: "text-purple-600",
      progressBg: "bg-purple-100",
      progressBar: "bg-purple-500",
      checkmark: "text-purple-500",
      ringGlow: "ring-purple-400/30",
      iconBg: "bg-purple-100",
    },
  };

  const steps = [
    {
      number: 1,
      icon: "📝",
      title: t("howItWorks.steps.1.title") as string,
      description: t("howItWorks.steps.1.description") as string,
      details: t("howItWorks.steps.1.details") as string[]
    },
    {
      number: 2,
      icon: "👨‍🏫",
      title: t("howItWorks.steps.2.title") as string,
      description: t("howItWorks.steps.2.description") as string,
      details: t("howItWorks.steps.2.details") as string[]
    },
    {
      number: 3,
      icon: "📊",
      title: t("howItWorks.steps.3.title") as string,
      description: t("howItWorks.steps.3.description") as string,
      details: t("howItWorks.steps.3.details") as string[]
    }
  ];

  return (
    <section ref={sectionRef} className="bg-gradient-to-b from-slate-50 to-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Naslov sa animacijom */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t("howItWorks.title")}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("howItWorks.subtitle")}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Animated Connecting line (desktop only) */}
          <motion.div
            className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 transform translate-y-8 shadow-lg opacity-60"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            style={{ transformOrigin: "left" }}
          ></motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const colors = colorSchemes[step.number as keyof typeof colorSchemes];
              const progressPercentage = (step.number / 3) * 100;

              return (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.2,
                    ease: "easeOut"
                  }}
                >
                  {/* Step number circle sa 3D efekatom i glow */}
                  <div className="flex justify-center mb-6">
                    <motion.div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${colors.gradient} text-white flex items-center justify-center text-3xl font-bold shadow-2xl ${colors.glow} border-4 border-white relative z-10 ring-8 ${colors.ringGlow}`}
                      whileHover={{
                        scale: 1.15,
                        rotate: 360,
                        transition: { type: "spring", stiffness: 300 }
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {step.number}
                    </motion.div>
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                      y: -5,
                      transition: { type: "spring", stiffness: 400 }
                    }}
                  >
                    <Card className={`hover:shadow-2xl transition-all duration-300 border-2 ${colors.border} h-full relative overflow-hidden`}>
                      {/* Progress badge u gornjem desnom uglu */}
                      <div className="absolute top-4 right-4 z-10">
                        <motion.span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${colors.badge}`}
                          whileHover={{ scale: 1.05 }}
                          animate={{
                            scale: [1, 1.05, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatType: "reverse"
                          }}
                        >
                          {step.number}/3
                        </motion.span>
                      </div>

                      <CardHeader className="text-center">
                        {/* Ikona sa background i hover animacijom */}
                        <motion.div
                          className={`inline-block mx-auto ${colors.iconBg} rounded-full p-4 mb-4`}
                          whileHover={{
                            scale: 1.2,
                            rotate: 5,
                            transition: { type: "spring", stiffness: 300 }
                          }}
                        >
                          <div className="text-6xl">{step.icon}</div>
                        </motion.div>

                        <CardTitle className="text-2xl text-slate-900 mb-2">
                          {step.title}
                        </CardTitle>
                        <CardDescription className="text-base text-slate-600 leading-relaxed">
                          {step.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent>
                        {/* Details lista sa animiranim checkmarks */}
                        <div className={`${colors.progressBg} rounded-lg p-4`}>
                          <h4 className="font-semibold text-slate-900 mb-3 text-sm">
                            {t("howItWorks.steps.1.detailsTitle")}
                          </h4>
                          <ul className="space-y-2">
                            {step.details.map((detail, detailIndex) => (
                              <motion.li
                                key={detailIndex}
                                className="flex items-start gap-2 text-sm group cursor-pointer"
                                initial={{ opacity: 0, x: -10 }}
                                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                                transition={{
                                  duration: 0.3,
                                  delay: index * 0.2 + detailIndex * 0.1 + 0.5
                                }}
                                whileHover={{
                                  x: 5,
                                  transition: { type: "spring", stiffness: 300 }
                                }}
                              >
                                <motion.span
                                  className={`${colors.checkmark} mt-0.5 font-bold`}
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                                  transition={{
                                    duration: 0.4,
                                    delay: index * 0.2 + detailIndex * 0.1 + 0.6,
                                    type: "spring",
                                    stiffness: 200
                                  }}
                                >
                                  ✓
                                </motion.span>
                                <span className="text-slate-700 group-hover:text-slate-900 transition-colors">
                                  {detail}
                                </span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Progress bar */}
                        <div className={`mt-4 ${colors.progressBg} rounded-full h-2 overflow-hidden`}>
                          <motion.div
                            className={`h-full ${colors.progressBar} rounded-full`}
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${progressPercentage}%` } : { width: 0 }}
                            transition={{
                              duration: 1,
                              delay: index * 0.2 + 0.8,
                              ease: "easeOut"
                            }}
                          />
                        </div>
                        <p className={`text-xs ${colors.text} text-center mt-2 font-semibold`}>
                          {Math.round(progressPercentage)}% napretka
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Arrow sa animacijom (desktop only) */}
                  {index < steps.length - 1 && (
                    <motion.div
                      className="hidden lg:block absolute top-1/2 -right-8 text-5xl text-slate-400 transform -translate-y-1/2 z-20"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.2 + 1,
                      }}
                      whileHover={{
                        x: 5,
                        transition: { type: "spring", stiffness: 300 }
                      }}
                    >
                      →
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Footer message sa animacijom */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <div className="bg-gradient-to-r from-green-50 via-blue-50 to-purple-50 border-2 border-gradient-to-r from-green-200 via-blue-200 to-purple-200 rounded-xl p-8 max-w-3xl mx-auto shadow-lg">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-2xl">🎉</span>
              <p className="text-xl text-slate-800 font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t("howItWorks.closingTitle")}
              </p>
              <span className="text-2xl">🎉</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              {t("howItWorks.closingText")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
