import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100 flex items-center justify-center p-6"
                    />

                    <div className="fixed inset-0 z-101 pointer-events-none flex items-center justify-center p-4 md:p-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="bg-[#1a1a1a] w-full max-w-2xl rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative pointer-events-auto shadow-2xl border border-white/5"
                        >
                            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FF5C35] opacity-10 blur-[100px] pointer-events-none" />
                            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#54603d] opacity-10 blur-[100px] pointer-events-none" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-10">
                                    <div>
                                        {title && (
                                            <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tighter leading-none mb-2">
                                                {title}
                                            </h2>
                                        )}
                                        <div className="h-1 w-20 bg-[#FF5C35] rounded-full mt-4" />
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.1, rotate: 90 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={onClose}
                                        className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-white transition-colors border border-white/10"
                                    >
                                        <X size={20} />
                                    </motion.button>
                                </div>
                                {children}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};
