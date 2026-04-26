import { motion } from "framer-motion";
import { Terminal, Shield, Zap, ChevronRight } from "lucide-react";

export default function ChallengeCard({ title, difficulty, category, points }) {
    const getDifficultyColor = () => {
        switch (difficulty) {
            case "Easy": return "text-primary border-primary/20 bg-primary/5";
            case "Medium": return "text-secondary border-secondary/20 bg-secondary/5";
            case "Hard": return "text-accent border-accent/20 bg-accent/5";
            default: return "text-gray-400 border-white/10 bg-white/5";
        }
    };

    return (
        <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="bg-bgDarker border border-glassBorder p-5 rounded-2xl group cursor-pointer hover:border-primary/30 transition-all relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
            
            <div className="flex justify-between items-start mb-4">
                <div className={`text-[10px] font-black px-2 py-1 rounded border uppercase ${getDifficultyColor()}`}>
                    {difficulty}
                </div>
                <div className="text-xs text-gray-500 font-mono">{points} PTS</div>
            </div>

            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
                {title}
            </h3>
            
            <div className="flex items-center gap-2 mb-6">
                <span className="text-[10px] bg-white/5 text-gray-400 px-2 py-0.5 rounded-full border border-white/5 italic">
                    #{category}
                </span>
            </div>

            <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-full py-2 bg-secondary/10 border border-secondary/20 text-secondary rounded-xl font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-secondary group-hover:text-bgDark transition-all uppercase"
            >
                VIEW STATUS <ChevronRight size={16} />
            </motion.button>

        </motion.div>
    );
}