import { LayoutDashboard, Users, AlertCircle, Megaphone, Map, Settings, LogOut, User } from "lucide-react";
import { motion } from "framer-motion";

export default function Sidebar() {
    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: "Overview", active: true },
        { icon: <Users size={20} />, label: "Crowd Control", active: false },
        { icon: <Map size={20} />, label: "Venue Map", active: false },
        { icon: <AlertCircle size={20} />, label: "Incidents", active: false },
        { icon: <Megaphone size={20} />, label: "Announcements", active: false },
    ];

    return (
        <div className="w-64 h-screen bg-bgDarker/80 backdrop-blur-2xl border-r border-glassBorder p-6 flex flex-col">
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-10"
            >
                <h1 className="text-2xl font-black tracking-tighter text-secondary drop-shadow-[0_0_8px_rgba(0,209,255,0.5)]">
                    STADIUM<span className="text-white">BRAIN</span>
                </h1>
                <div className="text-[10px] uppercase tracking-[0.2em] text-secondary/50 font-bold mt-1">AI Crowd Intelligence</div>
            </motion.div>

            <nav className="space-y-2 flex-1">
                {navItems.map((item, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ x: 5, backgroundColor: "rgba(0, 209, 255, 0.05)" }}
                        className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-colors ${
                            item.active ? "text-secondary bg-secondary/10 border border-secondary/20" : "text-gray-400 hover:text-white"
                        }`}
                    >
                        {item.icon}
                        <span className="font-medium">{item.label}</span>
                    </motion.div>
                ))}
            </nav>

            <div className="pt-6 border-t border-glassBorder space-y-4">
                <div className="flex items-center gap-3 p-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-secondary to-primary p-[2px]">
                        <div className="w-full h-full rounded-full bg-bgDark flex items-center justify-center">
                            <User size={20} className="text-secondary" />
                        </div>
                    </div>
                    <div>
                        <div className="text-sm font-bold text-white">Event_Manager</div>
                        <div className="text-[10px] text-secondary uppercase font-bold">Duty: Sector Alpha</div>
                    </div>
                </div>
                
                <div className="flex justify-between px-2 text-gray-500">
                    <Settings size={18} className="hover:text-white cursor-pointer transition-colors" />
                    <LogOut size={18} className="hover:text-accent cursor-pointer transition-colors" />
                </div>
            </div>
        </div>
    );
}
