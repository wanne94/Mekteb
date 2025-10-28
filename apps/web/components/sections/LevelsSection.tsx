"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/contexts/LanguageContext";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Color schemes for each level
const colorSchemes = {
  1: {
    header: "from-green-500 to-green-600",
    badge: "bg-green-100 text-green-700 border-green-300",
    border: "border-green-200",
    progress: "bg-green-500",
    glow: "shadow-green-500/50",
    ring: "from-green-500 to-green-600"
  },
  2: {
    header: "from-blue-500 to-blue-600",
    badge: "bg-blue-100 text-blue-700 border-blue-300",
    border: "border-blue-200",
    progress: "bg-blue-500",
    glow: "shadow-blue-500/50",
    ring: "from-blue-500 to-blue-600"
  },
  3: {
    header: "from-purple-500 to-purple-600",
    badge: "bg-purple-100 text-purple-700 border-purple-300",
    border: "border-purple-200",
    progress: "bg-purple-500",
    glow: "shadow-purple-500/50",
    ring: "from-purple-500 to-purple-600"
  },
  4: {
    header: "from-orange-500 to-orange-600",
    badge: "bg-orange-100 text-orange-700 border-orange-300",
    border: "border-orange-200",
    progress: "bg-orange-500",
    glow: "shadow-orange-500/50",
    ring: "from-orange-500 to-orange-600"
  },
  5: {
    header: "from-yellow-500 to-yellow-600",
    badge: "bg-yellow-100 text-yellow-700 border-yellow-300",
    border: "border-yellow-200",
    progress: "bg-yellow-500",
    glow: "shadow-yellow-500/50",
    ring: "from-yellow-500 to-yellow-600"
  }
};

interface LevelCardProps {
  level: {
    level: string;
    name: string;
    duration: string;
    badge: string;
    icon: string;
    ageRange: string;
    goals: string[];
  };
  index: number;
  total: number;
  goalsTitle: string;
}

function LevelCard({ level, index, total, goalsTitle }: LevelCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const colors = colorSchemes[(index + 1) as keyof typeof colorSchemes];
  const progressPercentage = ((index + 1) / total) * 100;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`flex flex-col lg:flex-row items-center gap-6 ${
        index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
      }`}
    >
      {/* Kartica */}
      <div className="w-full lg:w-5/12">
        <Card
          className={`
            hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]
            border-2 ${colors.border} group relative overflow-hidden
          `}
        >
          {/* Header */}
          <CardHeader className={`bg-gradient-to-r ${colors.header} text-white rounded-t-lg relative p-6`}>
            {/* Progress indicator - Gore lijevo umjesto desno */}
            <div className="absolute top-3 left-3 z-10">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold">
                {index + 1}/{total}
              </div>
            </div>

            {/* Badge - Gore desno, sada ima dovoljno prostora */}
            <div className="absolute top-3 right-3 z-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Badge className={`${colors.badge} border font-semibold px-3 py-1 text-xs animate-pulse`}>
                  {level.badge}
                </Badge>
              </motion.div>
            </div>

            {/* Icon and Level Number - Centrirano */}
            <div className="flex items-center justify-center gap-3 mb-4 mt-2">
              <motion.div
                className="text-6xl"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {level.icon}
              </motion.div>
              <div className="text-5xl font-bold">{level.level}</div>
            </div>

            {/* Naziv stepena - Centrirano */}
            <CardTitle className="text-2xl mb-3 text-center">{level.name}</CardTitle>

            {/* Duration and Age Range - U jednom redu, centrirano */}
            <div className="flex items-center justify-center gap-4 text-sm">
              <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1">
                <span>⏱️</span>
                <span>{level.duration}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1">
                <span>👶</span>
                <span>{level.ageRange}</span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            {/* Goals */}
            <h4 className="font-semibold text-slate-900 mb-3">{goalsTitle}</h4>
            <ul className="space-y-2 mb-4">
              {level.goals.map((goal, goalIndex) => (
                <motion.li
                  key={goalIndex}
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.15 + goalIndex * 0.1 }}
                >
                  <span className="text-green-500 mt-1 font-bold">✓</span>
                  <span className="text-slate-700">{goal}</span>
                </motion.li>
              ))}
            </ul>

            {/* Progress bar */}
            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-600 font-medium">Progres</span>
                <span className="text-xs text-slate-600 font-bold">{Math.round(progressPercentage)}%</span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${colors.progress} rounded-full`}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${progressPercentage}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: index * 0.15 + 0.5, ease: "easeOut" }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Broj u krugu (samo desktop) */}
      <div className="hidden lg:block">
        <motion.div
          className={`
            w-16 h-16 rounded-full bg-gradient-to-br ${colors.ring}
            text-white flex items-center justify-center text-2xl font-bold
            shadow-lg ${colors.glow} border-4 border-white
          `}
          whileHover={{ scale: 1.1, rotate: 360 }}
          transition={{ type: "spring", stiffness: 200, duration: 0.6 }}
        >
          {index + 1}
        </motion.div>
      </div>

      {/* Prazan prostor za drugi red */}
      <div className="hidden lg:block w-5/12"></div>
    </motion.div>
  );
}

export function LevelsSection() {
  const { t } = useLanguage();

  const levels = [
    {
      level: t("levels.list.1.level") as string,
      name: t("levels.list.1.name") as string,
      duration: t("levels.list.1.duration") as string,
      badge: t("levels.list.1.badge") as string,
      icon: t("levels.list.1.icon") as string,
      ageRange: t("levels.list.1.ageRange") as string,
      goals: t("levels.list.1.goals") as string[]
    },
    {
      level: t("levels.list.2.level") as string,
      name: t("levels.list.2.name") as string,
      duration: t("levels.list.2.duration") as string,
      badge: t("levels.list.2.badge") as string,
      icon: t("levels.list.2.icon") as string,
      ageRange: t("levels.list.2.ageRange") as string,
      goals: t("levels.list.2.goals") as string[]
    },
    {
      level: t("levels.list.3.level") as string,
      name: t("levels.list.3.name") as string,
      duration: t("levels.list.3.duration") as string,
      badge: t("levels.list.3.badge") as string,
      icon: t("levels.list.3.icon") as string,
      ageRange: t("levels.list.3.ageRange") as string,
      goals: t("levels.list.3.goals") as string[]
    },
    {
      level: t("levels.list.4.level") as string,
      name: t("levels.list.4.name") as string,
      duration: t("levels.list.4.duration") as string,
      badge: t("levels.list.4.badge") as string,
      icon: t("levels.list.4.icon") as string,
      ageRange: t("levels.list.4.ageRange") as string,
      goals: t("levels.list.4.goals") as string[]
    },
    {
      level: t("levels.list.5.level") as string,
      name: t("levels.list.5.name") as string,
      duration: t("levels.list.5.duration") as string,
      badge: t("levels.list.5.badge") as string,
      icon: t("levels.list.5.icon") as string,
      ageRange: t("levels.list.5.ageRange") as string,
      goals: t("levels.list.5.goals") as string[]
    }
  ];

  return (
    <section id="stepeni" className="bg-gradient-to-b from-blue-50 to-white py-20 px-4 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        {/* Naslov */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t("levels.title")}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("levels.subtitle")}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertikalna linija (desktop) - sa gradijentom */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-green-400 via-blue-400 via-purple-400 via-orange-400 to-yellow-500 transform -translate-x-1/2 shadow-lg opacity-60"></div>

          {/* Kartice */}
          <div className="space-y-8">
            {levels.map((level, index) => (
              <LevelCard
                key={index}
                level={level}
                index={index}
                total={levels.length}
                goalsTitle={t("levels.list.1.title") as string}
              />
            ))}
          </div>
        </div>

        {/* Napomena */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <p className="text-lg text-slate-700 max-w-3xl mx-auto mb-3">
            {t("levels.closingText")}
          </p>
          <p className="text-sm text-slate-600 italic">
            {t("levels.footnote")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
