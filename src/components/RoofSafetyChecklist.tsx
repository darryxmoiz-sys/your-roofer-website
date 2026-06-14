"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiAlertTriangle, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { MdRoofing } from "react-icons/md";

type Answer = "yes" | "no" | null;

interface Question {
  id: number;
  text: string;
  icon: string;
  riskLabel: string;
}

const questions: Question[] = [
  {
    id: 1,
    text: "Are there missing, cracked, or slipped tiles on your roof?",
    icon: "🪨",
    riskLabel: "Tile damage",
  },
  {
    id: 2,
    text: "Do you have damp patches, staining, or water marks on your ceilings?",
    icon: "💧",
    riskLabel: "Water ingress",
  },
  {
    id: 3,
    text: "Are your gutters overflowing, sagging, or pulling away from the fascia?",
    icon: "🌊",
    riskLabel: "Drainage failure",
  },
  {
    id: 4,
    text: "Is there significant moss, algae, or lichen growth on your roof?",
    icon: "🌿",
    riskLabel: "Biological growth",
  },
  {
    id: 5,
    text: "Has it been over 5 years since your last professional roof inspection?",
    icon: "📅",
    riskLabel: "Overdue inspection",
  },
];

export default function RoofSafetyChecklist() {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const yesCount = Object.values(answers).filter((a) => a === "yes").length;
  const allAnswered = Object.keys(answers).length === questions.length;

  const handleAnswer = (id: number, answer: Answer) => {
    setAnswers((prev) => ({ ...prev, [id]: answer }));
  };

  const handleSubmit = () => {
    if (allAnswered) setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const isUrgent = yesCount >= 2;

  return (
    <section
      className="py-20 md:py-28 bg-[#1a1a1a]"
      id="roof-safety"
      ref={ref}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="w-16 h-16 rounded-full bg-[#8B2635]/15 border border-[#8B2635]/40 flex items-center justify-center mx-auto mb-5">
            <MdRoofing className="w-8 h-8 text-[#8B2635]" />
          </div>
          <p className="font-oswald text-xs uppercase tracking-[0.2em] text-[#D4A843] mb-3">
            Quick Roof Health Check
          </p>
          <h2 className="font-oswald text-3xl sm:text-4xl md:text-5xl font-bold text-[#F7F5F0] uppercase tracking-tight">
            Is Your Roof Safe?
          </h2>
          <p className="mt-4 text-gray-400 font-inter text-sm md:text-base leading-relaxed">
            Answer 5 quick questions to see if your roof needs professional
            attention. Takes less than 60 seconds.
          </p>
        </motion.div>

        {/* Questions */}
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="questions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col gap-4"
            >
              {questions.map((q, i) => {
                const answer = answers[q.id];
                return (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.45, delay: i * 0.1 }}
                    className={`bg-[#222222] border rounded-lg p-5 transition-all duration-300 ${
                      answer === "yes"
                        ? "border-[#C0392B]/60 bg-[#C0392B]/5"
                        : answer === "no"
                        ? "border-[#4A5568]/60"
                        : "border-[#333]"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      {/* Question text */}
                      <div className="flex items-start gap-3 flex-1">
                        <span className="text-xl flex-shrink-0 mt-0.5">
                          {q.icon}
                        </span>
                        <div>
                          <span className="text-[10px] font-oswald uppercase tracking-widest text-[#4A5568] block mb-1">
                            Q{q.id} — {q.riskLabel}
                          </span>
                          <p className="text-[#F7F5F0] font-inter text-sm md:text-base leading-snug">
                            {q.text}
                          </p>
                        </div>
                      </div>

                      {/* Yes / No buttons */}
                      <div className="flex gap-2 flex-shrink-0 sm:ml-4">
                        <button
                          onClick={() => handleAnswer(q.id, "yes")}
                          className={`checklist-btn yes ${
                            answer === "yes" ? "active" : ""
                          }`}
                        >
                          Yes
                        </button>
                        <button
                          onClick={() => handleAnswer(q.id, "no")}
                          className={`checklist-btn no ${
                            answer === "no" ? "active" : ""
                          }`}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Progress + Submit */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
                className="mt-2"
              >
                {/* Progress bar */}
                <div className="flex items-center justify-between text-xs text-gray-500 font-inter mb-2">
                  <span>
                    {Object.keys(answers).length} of {questions.length}{" "}
                    answered
                  </span>
                  {!allAnswered && (
                    <span className="text-[#D4A843]">
                      {questions.length - Object.keys(answers).length} remaining
                    </span>
                  )}
                </div>
                <div className="w-full h-1.5 bg-[#333] rounded-full overflow-hidden mb-6">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#8B2635] to-[#D4A843] rounded-full"
                    initial={{ width: "0%" }}
                    animate={{
                      width: `${
                        (Object.keys(answers).length / questions.length) * 100
                      }%`,
                    }}
                    transition={{ duration: 0.4 }}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!allAnswered}
                  className={`w-full py-4 font-oswald text-base uppercase tracking-wider rounded transition-all duration-300 flex items-center justify-center gap-2 ${
                    allAnswered
                      ? "btn-gold cursor-pointer"
                      : "bg-[#2a2a2a] text-gray-600 border border-[#333] cursor-not-allowed"
                  }`}
                >
                  Check My Roof Health
                  <FiArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            </motion.div>
          ) : (
            /* Results panel */
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {isUrgent ? (
                /* URGENT result */
                <div className="bg-[#1a0505] border-2 border-[#C0392B] rounded-xl p-8 md:p-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#C0392B]/20 border-2 border-[#C0392B] flex items-center justify-center mx-auto mb-5">
                    <FiAlertTriangle className="w-8 h-8 text-[#C0392B]" />
                  </div>
                  <span className="inline-block font-oswald text-xs uppercase tracking-widest bg-[#C0392B] text-white px-3 py-1 rounded-full mb-4">
                    ⚠ Roof Requires Attention
                  </span>
                  <h3 className="font-oswald text-2xl md:text-3xl font-bold text-[#F7F5F0] uppercase mb-3">
                    Your roof needs attention
                  </h3>
                  <p className="text-gray-300 font-inter text-sm md:text-base mb-2">
                    You answered <strong className="text-[#C0392B]">Yes</strong>{" "}
                    to {yesCount} out of 5 indicators. These are warning signs
                    that should not be ignored — roof problems left untreated
                    escalate quickly.
                  </p>
                  <p className="text-gray-400 font-inter text-sm mb-8">
                    A free inspection costs you nothing. Catching a problem
                    early can save thousands in structural repair costs.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href="#contact"
                      className="btn-red text-center flex items-center justify-center gap-2"
                    >
                      <FiArrowRight className="w-4 h-4" />
                      Book FREE Inspection Now
                    </a>
                    <a
                      href="tel:01210000000"
                      className="btn-outline-red text-center"
                    >
                      Call 0121 XXX XXXX
                    </a>
                  </div>
                  <button
                    onClick={handleReset}
                    className="mt-5 text-gray-600 text-xs font-inter underline hover:text-gray-400 transition-colors"
                  >
                    Take the quiz again
                  </button>
                </div>
              ) : (
                /* HEALTHY result */
                <div className="bg-[#031a09] border-2 border-[#1a6b35] rounded-xl p-8 md:p-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#1a6b35]/30 border-2 border-[#2d9e52] flex items-center justify-center mx-auto mb-5">
                    <FiCheckCircle className="w-8 h-8 text-[#2d9e52]" />
                  </div>
                  <span className="inline-block font-oswald text-xs uppercase tracking-widest bg-[#1a6b35] text-white px-3 py-1 rounded-full mb-4">
                    ✓ Looking Good
                  </span>
                  <h3 className="font-oswald text-2xl md:text-3xl font-bold text-[#F7F5F0] uppercase mb-3">
                    Your roof looks healthy
                  </h3>
                  <p className="text-gray-300 font-inter text-sm md:text-base mb-2">
                    You answered{" "}
                    <strong className="text-[#2d9e52]">Yes</strong> to only{" "}
                    {yesCount} indicator
                    {yesCount !== 1 ? "s" : ""}. That&apos;s reassuring — but
                    roofs benefit from an annual professional check, even when
                    everything looks fine from the ground.
                  </p>
                  <p className="text-gray-400 font-inter text-sm mb-8">
                    We still recommend a free annual visual inspection. Early
                    detection of minor issues prevents costly future repairs.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a href="#contact" className="btn-gold text-center">
                      Book Annual Check — It&apos;s Free
                    </a>
                    <a
                      href="tel:01210000000"
                      className="btn-outline-red text-center"
                    >
                      Talk to an Expert
                    </a>
                  </div>
                  <button
                    onClick={handleReset}
                    className="mt-5 text-gray-600 text-xs font-inter underline hover:text-gray-400 transition-colors"
                  >
                    Take the quiz again
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
