import { motion, type Variants } from 'framer-motion';
import AboutImage from '../assets/About.jpg';

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    },
};

const imageReveal: Variants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    },
};

const About: React.FC = () => {
    return (
        <section className="bg-white overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-20 pt-16">
                <motion.div
                    variants={imageReveal}
                    initial="hidden"
                    animate="visible"
                    className="rounded-[40px] overflow-hidden shadow-sm"
                >
                    <img
                        src={AboutImage}
                        alt="Creative team collaborating in a modern workspace"
                        className="w-full h-[420px] object-cover"
                        loading="lazy"
                        decoding="async"
                    />
                </motion.div>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-5xl mx-auto px-6 md:px-20 py-24"
            >
                <motion.h1
                    variants={fadeUp}
                    className="text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]"
                >
                    We built your dream
                </motion.h1>

                <motion.p
                    variants={fadeUp}
                    className="mt-6 text-lg text-gray-500 max-w-2xl"
                >
                    Not just products. Not just visuals.
                    We build experiences that feel intentional, human, and enduring.
                </motion.p>
            </motion.div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                className="max-w-4xl mx-auto px-6 md:px-20 pb-32"
            >
                <motion.h2
                    variants={fadeUp}
                    className="text-4xl md:text-5xl font-semibold tracking-tight mb-8"
                >
                    Our story
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    className="text-lg text-gray-600 leading-relaxed max-w-3xl"
                >
                    We started with a simple belief — that great design and thoughtful
                    technology can transform ambitious ideas into meaningful digital
                    experiences. What began as a small group of curious creators quickly
                    evolved into a studio built on trust, experimentation, and clarity.
                </motion.p>

                <motion.p
                    variants={fadeUp}
                    className="text-lg text-gray-600 leading-relaxed max-w-3xl mt-6"
                >
                    Today, we collaborate with forward-thinking brands and teams who care
                    deeply about quality. We obsess over details, move intentionally, and
                    design systems that scale — always guided by real human needs and long-term
                    impact.
                </motion.p>

                <motion.p
                    variants={fadeUp}
                    className="text-lg text-gray-600 leading-relaxed max-w-3xl mt-6"
                >
                    Every project is a partnership. Every decision has purpose.
                    That’s how we turn vision into reality.
                </motion.p>
            </motion.div>
        </section>
    );
};

export default About;
