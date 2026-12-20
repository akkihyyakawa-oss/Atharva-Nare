'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILLS } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

export function AboutSkills() {
  const [activeId, setActiveId] = useState<string>(SKILLS[0].id);
  const activeSkill = SKILLS.find((skill) => skill.id === activeId) ?? SKILLS[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Skill Selector List */}
      <div
        role="tablist"
        aria-label="Areas of exploration and skills"
        className="lg:col-span-5 flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]"
      >
        {SKILLS.map((skill, idx) => {
          const isSelected = skill.id === activeId;
          return (
            <button
              key={skill.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`skill-panel-${skill.id}`}
              id={`skill-tab-${skill.id}`}
              onClick={() => setActiveId(skill.id)}
              className={cn(
                'group flex min-h-[60px] w-full items-center justify-between gap-4 px-3 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]',
                isSelected
                  ? 'bg-[#D4B27A]/[0.07] text-[#E6CCA0]'
                  : 'text-[#F5F3EE]/80 hover:bg-white/[0.03] hover:text-[#F5F3EE]'
              )}
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-xs tabular-nums text-[#9C7E4A]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-serif text-xl sm:text-2xl">
                  {skill.title}
                </span>
              </span>
              <span
                className={cn(
                  'text-xs shrink-0 transition-opacity',
                  isSelected ? 'text-[#D4B27A] opacity-100' : 'text-[#706D67] opacity-70'
                )}
              >
                {skill.stage}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Detail Panel */}
      <div className="lg:col-span-7 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSkill.id}
            id={`skill-panel-${activeSkill.id}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${activeSkill.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface p-7 sm:p-10 space-y-6"
          >
            <div className="space-y-2">
              <p className="text-xs tracking-[0.12em] text-[#D4B27A]">
                {activeSkill.stage}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#F5F3EE]">
                {activeSkill.title}
              </h3>
            </div>

            <p className="text-[15px] leading-[1.75] text-[#A19E97]">
              {activeSkill.summary}
            </p>

            <div className="pt-4 border-t border-white/[0.08]">
              <p className="text-xs tracking-[0.1em] text-[#706D67] mb-3">
                Current Focus Areas
              </p>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeSkill.focusAreas.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#F5F3EE]/90"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-[#D4B27A] shrink-0"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
