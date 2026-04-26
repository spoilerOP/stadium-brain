import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({ title, value, trend, isUp }) {
    return (
        <motion.div
            whileHover={{ y: -5, borderColor: "rgba(0, 209, 255, 0.3)" }}
            className="bg-glass border border-glassBorder backdrop-blur-xl p-6 rounded-2xl shadow-2xl transition-colors relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-secondary/10 transition-colors" />
            
            <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">{title}</h2>
            <div className="flex items-end gap-3">
                <p className="text-3xl font-black text-white">{value}</p>
                {trend && (
                    <div className={`flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 ${
                        isUp ? "text-secondary bg-secondary/10" : "text-accent bg-accent/10"
                    }`}>
                        {isUp ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                        {trend}
                    </div>
                )}
            </div>
            
            <div className="mt-4 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: value.includes('%') ? value : "100%" }}
                    className={`h-full ${isUp ? "bg-secondary shadow-[0_0_8px_rgba(0,209,255,0.5)]" : "bg-accent shadow-[0_0_8px_rgba(255,0,85,0.5)]"}`}
                />
            </div>
        </motion.div>
    );
}
