import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const plans = [
  {
    name: 'Basic plan',
    monthlyPrice: 10,
    description: 'Basic features for up to 10 users.',
    features: ['Access to basic features', 'Basic reporting', 'Up to 10 users', '20GB data'],
    highlight: false,
  },
  {
    name: 'Business plan',
    monthlyPrice: 20,
    badge: 'Popular',
    description: 'Everything in Basic, plus more.',
    features: ['200+ integrations', 'Advanced analytics', 'Up to 20 users', '40GB data'],
    highlight: true,
  },
  {
    name: 'Enterprise plan',
    monthlyPrice: 40,
    description: 'Advanced features and unlimited scale.',
    features: ['Custom fields', 'Audit logs', 'Unlimited users', 'Unlimited data'],
    highlight: false,
  },
];

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section className="bg-white px-6 md:px-20 py-24 max-w-[1400px] mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-tight">
          We’ve got a plan <br />
          <span className="italic font-normal">that’s perfect for you</span>
        </h1>

        <div className="flex items-center justify-center gap-3 mt-10">
          <div className="bg-[#F3F3F3] p-1.5 rounded-full flex relative">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-300 ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-500'}`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-300 ${billingCycle === 'annual' ? 'text-white' : 'text-gray-500'}`}
            >
              Annual billing
            </button>
            <motion.div
              layoutId="activeCycle"
              className="absolute inset-y-1.5 bg-black rounded-full shadow-md"
              initial={false}
              animate={{
                x: billingCycle === 'monthly' ? 0 : '100%',
                width: '50%',
              }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              style={{ left: 6, width: 'calc(50% - 6px)' }}
            />
          </div>
          <span className="text-xs font-bold text-[#FF5C35] animate-pulse">Save 15%</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => {
          const displayPrice = billingCycle === 'monthly' 
            ? plan.monthlyPrice 
            : Math.floor(plan.monthlyPrice * 12 * 0.85);

          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative rounded-[40px] p-10 flex flex-col justify-between border border-transparent transition-shadow hover:shadow-2xl 
                ${plan.highlight ? 'bg-[#0C0C0C] text-white' : 'bg-[#F3F3F3] text-black'}
              `}
            >
              {plan.badge && (
                <span className="absolute top-8 right-8 text-[10px] font-bold uppercase tracking-widest bg-[#FF5C35] text-white px-3 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}

              <div>
                <h3 className="text-lg font-bold mb-6 tracking-tight uppercase">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-6xl font-medium tracking-tighter italic">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={displayPrice}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        ${displayPrice}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className={`text-sm font-medium ${plan.highlight ? 'text-gray-400' : 'text-gray-500'}`}>
                    /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                  </span>
                </div>
                <p className={`text-sm leading-relaxed mb-8 ${plan.highlight ? 'text-gray-400' : 'text-gray-500'}`}>
                  {plan.description}
                </p>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-[11px] transition-all
                    ${plan.highlight ? 'bg-[#FF5C35] text-white' : 'bg-black text-white'}
                  `}
                >
                  Get started now
                </motion.button>
              </div>

              <div className={`my-8 h-px ${plan.highlight ? 'bg-white/10' : 'bg-black/5'}`} />

              <div className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">What's included</p>
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                      <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] 
                        ${plan.highlight ? 'bg-white text-black' : 'bg-[#FF5C35] text-white'}`}>
                        ✓
                      </span>
                      <span className={plan.highlight ? 'text-gray-300' : 'text-gray-700'}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Pricing;