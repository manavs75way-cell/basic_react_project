import React from 'react';

export const Shimmer = () => (
    <div className="w-full h-full bg-gray-200 relative overflow-hidden rounded-[40px]">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/50 to-transparent" />
    </div>
);

export const FeaturesSkeleton: React.FC = () => {
    return (
        <section className="flex flex-col items-center px-6 md:px-20 py-10 max-w-[1400px] mx-auto animate-pulse">
            <header className="text-center w-full max-w-3xl py-10 flex flex-col items-center">
                <div className="h-16 w-3/4 bg-gray-200 rounded-2xl mb-4" />
                <div className="h-4 w-full bg-gray-100 rounded-lg mb-2" />
                <div className="h-4 w-2/3 bg-gray-100 rounded-lg" />
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5 w-full auto-rows-[180px]">
                <div className="md:col-span-2 md:row-span-2"><Shimmer /></div>

                <div className="md:col-span-1 md:row-span-2"><Shimmer /></div>

                <div className="md:col-span-1 md:row-span-2"><Shimmer /></div>

                <div className="md:col-span-2 flex gap-3">
                    <div className="flex-1"><Shimmer /></div>
                    <div className="flex-1"><Shimmer /></div>
                </div>

                <div className="md:col-span-1"><Shimmer /></div>

                <div className="md:col-span-1"><Shimmer /></div>

                <div className="md:col-span-1"><Shimmer /></div>

                <div className="md:col-span-3"><Shimmer /></div>
            </div>
        </section>
    );
};