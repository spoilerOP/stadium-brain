import { motion } from "framer-motion";

export default function PerformanceChart() {
    // Mock data for the chart path (representing peak flows)
    const points = "0,80 40,60 80,75 120,30 160,20 200,45 240,60 280,15 320,35 360,25 400,10";
    
    return (
        <div className="bg-glass backdrop-blur-2xl border border-glassBorder p-6 rounded-2xl h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-lg font-black text-white tracking-tight italic">LIVE OCCUPANCY</h2>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Crowd Flow Density - Sector Alpha</p>
                </div>
                <div className="text-right">
                    <div className="text-xl font-black text-secondary">64,280</div>
                    <div className="text-[10px] text-secondary/50 font-bold uppercase">Total Attendance</div>
                </div>
            </div>

            <div className="flex-1 relative mt-4">
                <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible">
                    <defs>
                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#00d1ff" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#00d1ff" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    
                    {/* Grid lines */}
                    {[0, 25, 50, 75, 100].map((y) => (
                        <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    ))}

                    {/* Area fill */}
                    <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d={`M ${points} V 100 H 0 Z`}
                        fill="url(#chartGradient)"
                    />

                    {/* Main line */}
                    <motion.polyline
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        fill="none"
                        stroke="#00d1ff"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={points}
                        className="drop-shadow-[0_0_8px_rgba(0,209,255,0.5)]"
                    />

                    {/* Data points */}
                    {points.split(" ").map((p, i) => {
                        const [x, y] = p.split(",");
                        return (
                            <motion.circle
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 1 + (i * 0.1) }}
                                cx={x}
                                cy={y}
                                r="4"
                                fill="#0b0f17"
                                stroke="#00d1ff"
                                strokeWidth="2"
                            />
                        );
                    })}
                </svg>
            </div>

            <div className="flex justify-between mt-6 text-[10px] text-gray-600 font-bold uppercase tracking-widest px-2">
                <span>12:00 PM</span>
                <span>01:00 PM</span>
                <span>02:00 PM</span>
                <span>03:00 PM</span>
            </div>
        </div>
    );
}

