'use client'

import { motion } from 'framer-motion'
import { AchievementCard } from '../achievement-card'

interface Achievement {
  title: string
  description: string
}

interface EducationSectionProps {
  schoolName: string
  period: string
  description: string
  achievements: Achievement[]
}

export function EducationSection({
  schoolName,
  period,
  description,
  achievements,
}: EducationSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div variants={itemVariants} className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
            {schoolName}
          </h1>
          <p className="text-lg text-primary font-semibold mb-4">{period}</p>
          <p className="text-lg text-foreground/70 leading-relaxed max-w-2xl">
            {description}
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {achievements.map((achievement, index) => (
            <motion.div key={index} variants={itemVariants}>
              <AchievementCard
                title={achievement.title}
                description={achievement.description}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
