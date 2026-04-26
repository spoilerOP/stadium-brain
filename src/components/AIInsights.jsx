import { Brain, Users, Clock, AlertTriangle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function AIInsights() {
    const insights = [
        { text: "Gate 4 bottleneck detected. Redirecting 15% of flow to Gate 6.", type: "warning", icon: <Users size={14} /> },
        { text: "Concession Stand B wait time dropped to 3 mins. Update app status.", type: "success", icon: <Clock size={14} /> },
        { text: "Section 124 density increasing. Deploying 2 extra stewards.", type: "info", icon: <AlertTriangle size={14} /> },
    ];

    return (
        <div className="bg-glass backdrop-blur-2xl border border-glassBorder p-6 rounded-2xl h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                        <Brain size={20} className="text-secondary" />
                    </div>
                    <h2 className="text-lg font-black text-white tracking-tight italic uppercase">STADIUM AI</h2>
                </div>
                <span className="text-[10px] font-black px-2 py-1 bg-secondary/20 text-secondary border border-secondary/30 rounded uppercase animate-pulse">
                    Logistics Core Active
                </span>
            </div>

            <div className="space-y-4 flex-1">
                {insights.map((item, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex gap-4 items-start p-3 rounded-xl bg-white/5 border border-white/5 hover:border-secondary/20 transition-all group"
                    >
                        <div className={`mt-1 p-1.5 rounded-lg ${
                            item.type === "warning" ? "text-accent bg-accent/10" :
                            item.type === "success" ? "text-secondary bg-secondary/10" :
                            "text-primary bg-primary/10"
                        }`}>
                            {item.icon}
                        </div>
                        <p className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors leading-relaxed">
                            {item.text}
                        </p>
                    </motion.div>
                ))}
            </div>

            <button className="mt-6 w-full py-2 text-xs font-bold text-gray-500 hover:text-secondary transition-colors border-t border-glassBorder pt-4 uppercase tracking-widest">
                Force AI Recalculation
            </button>
        </div>
    );
}
