import React from 'react';
import { motion } from 'framer-motion';

const ScoreTicker = () => {
  return (
    <div className="bg-black/40 backdrop-blur-md border-b border-white/5 py-3 px-8 flex items-center justify-between overflow-hidden">
      <div className="flex items-center space-x-8">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-black text-xs shadow-lg shadow-red-600/20">RCB</div>
          <div className="flex flex-col">
            <div className="text-lg font-black tracking-tight leading-none">184/4</div>
            <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">(18.5 OVERS)</div>
          </div>
        </div>

        <div className="h-8 w-px bg-white/10" />

        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center font-black text-xs text-black shadow-lg shadow-yellow-500/20">CSK</div>
          <div className="flex flex-col">
            <div className="text-lg font-black tracking-tight leading-none text-gray-500 italic uppercase">Yet to Bat</div>
            <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">TARGET: ---</div>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="hidden md:flex flex-col items-end">
          <div className="text-[10px] text-secondary font-black uppercase tracking-widest animate-pulse">● LIVE FROM CHINNASWAMY</div>
          <div className="text-xs font-mono text-gray-400">WIN PROBABILITY: RCB 68%</div>
        </div>
        
        <div className="flex space-x-2">
            {[1, 4, 6, 'W', 2, 1].map((ball, i) => (
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-black border ${
                        ball === 'W' ? 'bg-red-600/20 border-red-500 text-red-500' : 
                        ball === 6 ? 'bg-secondary/20 border-secondary text-secondary' :
                        ball === 4 ? 'bg-blue-500/20 border-blue-500 text-blue-500' :
                        'bg-white/5 border-white/10 text-gray-400'
                    }`}
                >
                    {ball}
                </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ScoreTicker;
