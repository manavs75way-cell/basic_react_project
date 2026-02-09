import React, { useState, useEffect } from 'react';
import { Card, StatCard } from "../components/ui/card";
import { FeaturesSkeleton } from "../components/ui/featureSkeleton";
import f1 from "../assets/f1.avif"
import f2 from "../assets/f2.avif"

const Features: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 300);

        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return <FeaturesSkeleton />;
    }

    return (
        <section className="flex flex-col items-center px-6 md:px-20 py-10 max-w-[1400px] mx-auto">
            <header className="text-center max-w-3xl py-10">
                <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1]">
                    Introducing our Intentions in Focus
                </h1>
                <p className="text-gray-500 py-8 text-lg max-w-2xl mx-auto">
                    To deliver innovative solutions that enhance everyday life through
                    user-centric design. To be a global leader in design, inspiring
                    creativity and innovation.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5 w-full auto-rows-[180px]">
                <Card className="md:col-span-2 md:row-span-2 bg-gray-200">
                    <img
                        src={f1}
                        alt="Team collaborating in a modern workspace"
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                    />
                </Card>

                <StatCard
                    value="100"
                    title="Dedication"
                    description="We are committed to excellence in everything we do, ensuring the highest standards of quality. Our passion drives us to consistently deliver outstanding results."
                    className="md:col-span-1 md:row-span-2 bg-[#0C0C0C] text-white"
                    valueClassName="text-6xl font-medium"
                />

                <StatCard
                    value="01"
                    title="Mission"
                    description="To deliver innovative solutions that enhance everyday life through user-centric design."
                    className="md:col-span-1 md:row-span-2 bg-[#F3F3F3]"
                    valueClassName="text-5xl font-medium"
                />

                <div className="md:col-span-2 flex gap-3">
                    <Card className="flex-1 bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                        Be Orignal
                    </Card>
                    <Card className="flex-1 bg-gray-100 flex items-center justify-center text-blue-500 text-3xl">
                        ∞
                    </Card>
                </div>

                <Card className="md:col-span-1 bg-[#F3F3F3] p-6 flex flex-col justify-between">
                    <div className="text-5xl font-medium">7</div>
                    <p className="text-[11px] font-bold uppercase tracking-wide">
                        Office Branch
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Our office hubs are globally and regionally positioned</p>
                </Card>

                <StatCard
                    value="35"
                    title="Team members"
                    description="Our team collaborates closely to delivering exceptional issues with unwavering dedication. We collaborate closely to ensure every project."
                    className="md:col-span-1 md:row-span-1 bg-[#FF5C35] text-white "
                    valueClassName="text-6xl font-medium"
                />

                <StatCard
                    value="500"
                    title="ROI"
                    description="Achieve remarkable returns with proven strategies."
                    className="md:col-span-1 bg-[#F3F3F3]"
                    valueClassName="text-5xl font-medium"
                />

                <Card className="md:col-span-3 bg-gray-200">
                    <img
                        src={f2}
                        alt="Modern office interior"
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                    />
                </Card>
            </div>
        </section>
    );
};

export default Features;
