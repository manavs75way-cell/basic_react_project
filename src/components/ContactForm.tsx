import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';

interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

interface ContactFormProps {
    onSuccess?: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onSuccess }) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ContactFormData>();

    const onSubmit = async (data: ContactFormData) => {
        console.log('Form data submitted:', data);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        reset();
        if (onSuccess) onSuccess();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-gray-400">
                        Name
                    </label>
                    <input
                        id="name"
                        {...register('name', { required: 'Name is required' })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-[#FF5C35] transition-colors"
                        placeholder="John Doe"
                    />
                    {errors.name && (
                        <p className="text-[#FF5C35] text-[10px] font-bold uppercase tracking-widest">{errors.name.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-gray-400">
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Invalid email address',
                            },
                        })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-[#FF5C35] transition-colors"
                        placeholder="john@example.com"
                    />
                    {errors.email && (
                        <p className="text-[#FF5C35] text-[10px] font-bold uppercase tracking-widest">{errors.email.message}</p>
                    )}
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Subject
                </label>
                <input
                    id="subject"
                    {...register('subject', { required: 'Subject is required' })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-[#FF5C35] transition-colors"
                    placeholder="I have a project for you"
                />
                {errors.subject && (
                    <p className="text-[#FF5C35] text-[10px] font-bold uppercase tracking-widest">{errors.subject.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Message
                </label>
                <textarea
                    id="message"
                    rows={5}
                    {...register('message', { required: 'Message is required' })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-[#FF5C35] transition-colors resize-none"
                    placeholder="Tell me more about your ideas..."
                />
                {errors.message && (
                    <p className="text-[#FF5C35] text-[10px] font-bold uppercase tracking-widest">{errors.message.message}</p>
                )}
            </div>

            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#FF5C35] text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isSubmitting ? 'Sending...' : 'Send Message'}
            </motion.button>
        </form>
    );
};
