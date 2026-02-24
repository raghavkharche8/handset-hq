import { motion } from "framer-motion";

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-[60vh] text-center">
      <div className="w-16 h-16 bg-[#141414] border border-[#262626] rounded-xl flex items-center justify-center mb-6 shadow-lg">
        <span className="text-blue-500 font-bold text-xl">/</span>
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-white mb-2">{title}</h1>
      <p className="text-[#6B7280] max-w-md">
        This screen is part of the application structure but was simplified for this demonstration to focus on core requested views (Dashboard, Inventory, Intake, Analytics).
      </p>
    </motion.div>
  );
}
