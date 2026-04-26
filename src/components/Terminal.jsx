import { motion } from "framer-motion";

export default function Terminal() {
    return (
        <div className="bg-bgDarker rounded-2xl overflow-hidden border border-glassBorder shadow-2xl flex flex-col h-full min-h-[300px]">
            <div className="bg-white/5 px-4 py-2 flex items-center gap-2 border-b border-glassBorder">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-accent/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-secondary/50" />
                </div>
                <div className="text-[10px] text-gray-500 font-mono flex-1 text-center">COORDINATION_FEED — stadium_ops.log</div>
            </div>
            
            <div className="p-5 font-mono text-xs leading-relaxed space-y-1.5 overflow-auto flex-1 scrollbar-hide">
                <div className="flex gap-2">
                    <span className="text-secondary font-bold">ops@stadium:~$</span>
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                        className="w-2 h-4 bg-secondary"
                    />
                </div>
                
                <p className="text-gray-400">$ tail -f /logs/live_coordination.log</p>
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-1"
                >
                    <p className="text-secondary/80">[14:48:02] [INFO] Staff Sector Alpha deployed to Gate 4.</p>
                    <p className="text-secondary/80">[14:49:15] [INFO] Digital signage updated: "Please use Gate 6 for faster exit".</p>
                    <p className="text-yellow-400">[14:50:30] [WARN] Crowd density in Section 202 reaching yellow threshold.</p>
                    <p className="text-secondary">[14:51:10] [HINT] AI suggesting concession discount to balance North Stand flow.</p>
                    <p className="text-accent font-bold">[14:52:05] [ALERT] Priority response required: Minor medical at Section 12.</p>
                </motion.div>

                <div className="pt-4 text-[10px] text-gray-600 animate-pulse uppercase tracking-widest font-black">
                    Live Feed Active // Sector Alpha Syncing...
                </div>
            </div>
        </div>
    );
}
