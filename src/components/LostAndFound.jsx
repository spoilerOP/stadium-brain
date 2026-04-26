import { Search, Plus, Archive, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function LostAndFound() {
    const items = [
        { id: 1, item: "iPhone 15 Pro", location: "Section 124", time: "14:20", status: "Reported" },
        { id: 2, item: "Leather Wallet", location: "Gate 4", time: "14:10", status: "Found" },
        { id: 3, item: "Blue Backpack", location: "Concession B", time: "13:45", status: "Reported" },
    ];

    return (
        <div className="bg-glass backdrop-blur-2xl border border-glassBorder p-6 rounded-2xl h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-accent/10 rounded-lg">
                        <Search size={20} className="text-accent" />
                    </div>
                    <h2 className="text-lg font-black text-white tracking-tight italic uppercase">LOST & FOUND</h2>
                </div>
                <button className="flex items-center gap-1 text-[10px] font-black px-3 py-1 bg-accent/20 text-accent border border-accent/30 rounded uppercase hover:bg-accent hover:text-white transition-all">
                    <Plus size={12} /> Post Item
                </button>
            </div>

            <div className="space-y-3 flex-1 overflow-auto scrollbar-hide">
                {items.map((item) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-accent/20 transition-all group flex justify-between items-center"
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/5 rounded-lg group-hover:bg-accent/10 transition-colors text-gray-500 group-hover:text-accent">
                                <Archive size={16} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-white group-hover:text-accent transition-colors">{item.item}</h3>
                                <div className="flex items-center gap-2 text-[10px] text-gray-500">
                                    <MapPin size={10} /> {item.location} • {item.time}
                                </div>
                            </div>
                        </div>
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded border ${
                            item.status === "Found" ? "text-secondary border-secondary/20 bg-secondary/5" : "text-gray-400 border-white/10 bg-white/5"
                        }`}>
                            {item.status.toUpperCase()}
                        </span>
                    </motion.div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t border-glassBorder">
                <div className="text-[10px] text-gray-500 font-bold flex justify-between uppercase">
                    <span>Active Reports</span>
                    <span className="text-accent">12 Items Total</span>
                </div>
            </div>
        </div>
    );
}
