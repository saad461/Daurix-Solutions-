"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "next-view-transitions";
import {
  Rocket,
  ShoppingBag,
  Building2,
  Cpu,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Zap,
  Globe,
  Database,
  Bot,
  LucideIcon
} from "lucide-react";

interface Step {
  id: string;
  title: string;
  options: Option[];
}

interface Option {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  multiplier: number;
  basePrice?: number;
}

const STEPS: Step[] = [
  {
    id: "type",
    title: "What are you looking to build?",
    options: [
      { id: "saas", label: "SaaS Platform", description: "Multi-tenant software with subscriptions.", icon: Rocket, basePrice: 15000, multiplier: 1 },
      { id: "ecommerce", label: "E-commerce", description: "High-performance headless storefront.", icon: ShoppingBag, basePrice: 12000, multiplier: 1 },
      { id: "corporate", label: "Corporate Site", description: "Premium brand presence and lead gen.", icon: Building2, basePrice: 8000, multiplier: 1 },
      { id: "custom", label: "Custom Solution", description: "Bespoke internal tools or complex apps.", icon: Cpu, basePrice: 20000, multiplier: 1 },
    ]
  },
  {
    id: "features",
    title: "Which core features do you need?",
    options: [
      { id: "auth", label: "User Auth & Roles", description: "Secure login & permission systems.", icon: ShieldCheck, multiplier: 0.15 },
      { id: "payments", label: "Payments & Billing", description: "Stripe integration for revenue.", icon: Zap, multiplier: 0.2 },
      { id: "ai", label: "AI & LLM Integration", description: "Smart features and automated logic.", icon: Bot, multiplier: 0.35 },
      { id: "realtime", label: "Real-time Sync", description: "Live updates and collaboration.", icon: Database, multiplier: 0.25 },
    ]
  },
  {
    id: "complexity",
    title: "What is the project scale?",
    options: [
      { id: "mvp", label: "MVP (V1)", description: "Launch fast with core features.", icon: Rocket, multiplier: 1 },
      { id: "growth", label: "Growth", description: "Ready for high traffic and scaling.", icon: Globe, multiplier: 1.5 },
      { id: "enterprise", label: "Enterprise", description: "Highest security and complexity.", icon: ShieldCheck, multiplier: 2.5 },
    ]
  }
];

export default function ProjectPlanner() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string[]>>({
    type: [],
    features: [],
    complexity: []
  });
  const [isFinished, setIsFinished] = useState(false);

  const toggleOption = (stepId: string, optionId: string, isSingle: boolean = false) => {
    setSelections(prev => {
      const current = prev[stepId];
      if (isSingle) return { ...prev, [stepId]: [optionId] };

      const next = current.includes(optionId)
        ? current.filter(id => id !== optionId)
        : [...current, optionId];
      return { ...prev, [stepId]: next };
    });
  };

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const calculateResults = () => {
    const type = STEPS[0].options.find(o => o.id === selections.type[0]);
    if (!type) return { min: 0, max: 0, timeline: "" };

    let totalMultiplier = 1;
    selections.features.forEach(fId => {
      const feature = STEPS[1].options.find(o => o.id === fId);
      if (feature) totalMultiplier += feature.multiplier;
    });

    const complexity = STEPS[2].options.find(o => o.id === selections.complexity[0]);
    if (complexity) totalMultiplier *= complexity.multiplier;

    const base = type.basePrice || 10000;
    const finalPrice = base * totalMultiplier;

    let timeline = "6-8 weeks";
    if (totalMultiplier > 1.5) timeline = "10-14 weeks";
    if (totalMultiplier > 2.5) timeline = "4-6 months";

    return {
      min: Math.round(finalPrice * 0.9 / 1000) * 1000,
      max: Math.round(finalPrice * 1.2 / 1000) * 1000,
      timeline
    };
  };

  const results = calculateResults();

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-xl">
      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="flex justify-between items-end">
              <div>
                <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">
                  Step {currentStep + 1} of {STEPS.length}
                </span>
                <h2 className="text-3xl font-bold mt-2">{STEPS[currentStep].title}</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STEPS[currentStep].options.map((option) => {
                const isSelected = selections[STEPS[currentStep].id].includes(option.id);
                const Icon = option.icon;

                return (
                  <button
                    key={option.id}
                    onClick={() => toggleOption(STEPS[currentStep].id, option.id, STEPS[currentStep].id !== "features")}
                    className={`flex items-start gap-4 p-6 rounded-2xl border transition-all text-left group ${
                      isSelected
                        ? "bg-blue-600/10 border-blue-500 ring-1 ring-blue-500"
                        : "bg-white/5 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className={`p-3 rounded-xl transition-colors ${
                      isSelected ? "bg-blue-600 text-white" : "bg-white/5 text-gray-400 group-hover:text-white"
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{option.label}</h3>
                      <p className="text-gray-400 text-sm mt-1">{option.description}</p>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-5 h-5 text-blue-500 ml-auto flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between pt-8 border-t border-white/10">
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className="px-6 py-3 text-gray-400 hover:text-white disabled:opacity-0 transition-all flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" /> Back
              </button>
              <button
                onClick={nextStep}
                disabled={selections[STEPS[currentStep].id].length === 0}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {currentStep === STEPS.length - 1 ? "Calculate Investment" : "Next Step"}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 space-y-8"
          >
            <div className="inline-flex p-4 rounded-full bg-green-500/10 text-green-500 mb-4">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-bold">Your Project Roadmap</h2>
              <p className="text-gray-400 max-w-lg mx-auto">
                Based on your requirements, we&apos;ve estimated the investment and timeline for your {selections.type[0]} project.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto pt-8">
              <div className="p-8 bg-white/5 rounded-3xl border border-white/10 text-left">
                <span className="text-sm text-gray-400 uppercase tracking-widest font-mono">Investment Range</span>
                <div className="text-3xl font-bold mt-2 text-blue-500">
                  ${results.min.toLocaleString()} — ${results.max.toLocaleString()}
                </div>
                <p className="text-xs text-gray-500 mt-2">Professional MVP to Enterprise Grade</p>
              </div>
              <div className="p-8 bg-white/5 rounded-3xl border border-white/10 text-left">
                <span className="text-sm text-gray-400 uppercase tracking-widest font-mono">Estimated Timeline</span>
                <div className="text-3xl font-bold mt-2 text-white">
                  {results.timeline}
                </div>
                <p className="text-xs text-gray-500 mt-2">From Discovery to Production Launch</p>
              </div>
            </div>

            <div className="pt-8">
              <button
                onClick={() => setIsFinished(false)}
                className="text-gray-500 hover:text-white transition-colors"
              >
                ← Edit Requirements
              </button>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all text-white"
                >
                  Book Discovery Call
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 rounded-xl font-bold border border-white/10 transition-all text-white"
                >
                  View Similar Projects
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
