import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Modal } from './ui/Modal';
import { ContactForm } from './ContactForm';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    const [isContactModalOpen, setIsContactModalOpen] = React.useState(false);

    const openContactModal = () => setIsContactModalOpen(true);
    const closeContactModal = () => setIsContactModalOpen(false);

    return (
        <footer className="max-w-[1400px] mx-auto w-full">
            <div className="bg-[#54603d] text-white rounded-[3rem] p-10 md:p-20 overflow-hidden relative">

                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#FF5C35] opacity-10 blur-[100px] z-0" />

                <div className="relative z-10">

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-800 pb-16">
                        <h2 className="text-5xl md:text-8xl font-semibold tracking-tighter leading-none">
                            Have an idea?<br />
                            <span className="text-[#FF5C35]">Let's talk.</span>
                        </h2>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={openContactModal}
                            className="mt-8 md:mt-0 bg-white text-black px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs"
                        >
                            Get in touch
                        </motion.button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-16">
                        <div className="col-span-2 md:col-span-1">
                            <h3 className="text-2xl font-bold mb-6 italic">New Age.</h3>
                            <p className="text-gray-200 text-sm leading-relaxed max-w-[200px]">
                                Building the future of digital experiences with precision and passion.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-widest mb-6">Pages</h4>
                            <ul className="space-y-4 text-sm font-medium">
                                <li><Link to="/features" className="hover:text-[#FF5C35] transition-colors">Features</Link></li>
                                <li><Link to="/pricing" className="hover:text-[#FF5C35] transition-colors">Pricing</Link></li>
                                <li><Link to="/about" className="hover:text-[#FF5C35] transition-colors">About</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-widest mb-6">Social</h4>
                            <ul className="space-y-4 text-sm font-medium">
                                <li><a href="#" className="hover:text-[#FF5C35] transition-colors">Instagram</a></li>
                                <li><a href="#" className="hover:text-[#FF5C35] transition-colors">LinkedIn</a></li>
                                <li><a href="#" className="hover:text-[#FF5C35] transition-colors">Behance</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-gray-200 uppercase tracking-widest mb-6">Office</h4>
                            <p className="text-sm text-gray-100 leading-relaxed">
                                123 Design St.<br />
                                San Francisco, CA<br />
                                94103
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800 text-[10px] text-white font-bold tracking-widest uppercase">
                        <p>© {currentYear} New Age Inc. All rights reserved.</p>
                        <div className="flex gap-8 mt-4 md:mt-0">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>

            <Modal
                isOpen={isContactModalOpen}
                onClose={closeContactModal}
                title="Let's build something."
            >
                <div className="mb-8">
                    <p className="text-gray-400 text-lg leading-relaxed">
                        Have a project in mind or just want to say hi? <br />
                        Drop us a message and we'll get back to you across the <span className="text-white">New Age.</span>
                    </p>
                </div>
                <ContactForm onSuccess={closeContactModal} />
            </Modal>
        </footer>
    );
};

export default Footer;