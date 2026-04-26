import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import Terminal from "../components/Terminal";
import AIInsights from "../components/AIInsights";
import ChallengeCard from "../components/ChallengeCard";
import PerformanceChart from "../components/PerformanceChart";
import AlertBanner from "../components/AlertBanner";
import LostAndFound from "../components/LostAndFound";
import ScoreTicker from "../components/ScoreTicker";
import { motion } from "framer-motion";

export default function Dashboard() {
    return (
        <div className="flex bg-bgDark min-h-screen text-white font-sans selection:bg-secondary selection:text-bgDark">

            <Sidebar />

            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <AlertBanner />
                <ScoreTicker />
                
                <main className="flex-1 p-8 space-y-8 overflow-auto scrollbar-hide">
                
                {/* Header Section */}
                <div className="flex justify-between items-end">
                    <div>
                        <h2 className="text-3xl font-black tracking-tighter uppercase italic">Stadium <span className="text-secondary">Brain</span></h2>
                        <p className="text-gray-500 text-sm font-medium tracking-wide">AI-Powered Venue Management & Crowd Intelligence</p>
                    </div>

                    <div className="text-right">
                        <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">Match Time</div>
                        <div className="text-xl font-mono text-secondary">74:12 (2ND HALF)</div>
                    </div>
                </div>

                {/* Top Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="Total Occupancy" value="92%" trend="+2.4%" isUp={true} />
                    <StatCard title="Gate Throughput" value="1,240/m" trend="+15.2%" isUp={true} />
                    <StatCard title="Avg Wait (Min)" value="12.5" trend="-4.1%" isUp={true} />
                </div>

                {/* Middle Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <PerformanceChart />
                    </div>
                    <div className="lg:col-span-1">
                        <AIInsights />
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    <div className="xl:col-span-1">
                        <Terminal />
                    </div>
                    <div className="xl:col-span-1">
                        <LostAndFound />
                    </div>
                    
                    <div className="xl:col-span-1 space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-black italic uppercase tracking-tight">Staff Deployment</h2>
                            <button className="text-xs text-secondary font-bold hover:underline italic">MAP VIEW</button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <ChallengeCard title="Gate 4 Entry" difficulty="Medium" category="Crowd" points="SECURED" />
                            <ChallengeCard title="North Concourse" difficulty="Easy" category="Flow" points="NOMINAL" />
                            <ChallengeCard title="South Exit A" difficulty="Hard" category="Coordination" points="DEPLOYING" />
                            <ChallengeCard title="Medical Section 12" difficulty="Hard" category="Emergency" points="ACTIVE" />
                        </div>
                    </div>
                </div>

                {/* Footer simple */}
                <footer className="pt-8 text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em] text-center border-t border-white/5">
                    STADIUM BRAIN // AI VENUE SYSTEMS © 2026
                </footer>
            </main>
            </div>
        </div>
    );
}

