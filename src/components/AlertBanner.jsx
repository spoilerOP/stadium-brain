import { motion, AnimatePresence } from "framer-motion";
import { Megaphone, X, AlertTriangle } from "lucide-react";
import { useState } from "react";

export default function AlertBanner() {
    const [isVisible, setIsVisible] = useState(true);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-accent/20 border-b border-accent/30 backdrop-blur-md overflow-hidden"
                >
                    <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-accent/20 rounded-lg animate-pulse">
                                <AlertTriangle size={20} className="text-accent" />
                            </div>
                            <div>
                                <span className="text-accent font-black uppercase tracking-widest text-xs">Priority Alert:</span>
                                <p className="text-white text-sm font-medium">Heavy congestion detected at North Exit. Please use South Concourse for exit after the match.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <button className="px-4 py-1.5 bg-accent text-white text-xs font-black rounded uppercase hover:bg-accent/80 transition-colors">
                                BROADCAST TO APP
                            </button>
                            <button 
                                onClick={() => setIsVisible(false)}
                                className="text-gray-500 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
