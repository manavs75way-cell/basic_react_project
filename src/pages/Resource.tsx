import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Resource: React.FC = () => {
    const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 0, mins: 0, secs: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => ({ ...prev, secs: prev.secs > 0 ? prev.secs - 1 : 59 }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-[90vh] flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full max-w-5xl bg-[#0C0C0C] rounded-[3.5rem] p-8 md:p-20 overflow-hidden text-center"
            >
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FF5C35] opacity-20 blur-[100px]" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-600 opacity-10 blur-[100px]" />

                <div className="relative z-10">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#FF5C35] text-[10px] font-bold uppercase tracking-widest mb-6 border border-white/5"
                    >
                        Coming Spring 2026
                    </motion.span>

                    <h1 className="text-5xl md:text-8xl font-semibold text-white tracking-tighter leading-none mb-8">
                        The future is <br />
                        <span className="italic font-normal text-gray-400">worth the wait.</span>
                    </h1>

                    <p className="text-gray-400 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
                        We're building a new age of digital experiences. Our team is working hard
                        to bring the <span className="text-white">New Age</span> vision to life.
                    </p>

                    <div className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-16">
                        {Object.entries(timeLeft).map(([label, value]) => (
                            <div key={label} className="bg-white/5 rounded-3xl p-4 border border-white/5">
                                <div className="text-2xl md:text-3xl font-medium text-white">{value}</div>
                                <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{label}</div>
                            </div>
                        ))}
                    </div>


                </div>
            </motion.div>
        </div>
    );
};

export default Resource;