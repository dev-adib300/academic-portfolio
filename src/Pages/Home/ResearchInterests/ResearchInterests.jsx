import {
    HiOutlineChip,
    HiOutlineCog,
    HiOutlineLightBulb,
    HiOutlineAdjustments,
    HiOutlineDeviceMobile,
} from "react-icons/hi";

const ResearchInterests = () => {
    const interests = [
        {
            title: "Flexible & Piezoresistive Sensors",
            description:
                "Exploring flexible sensing technologies and piezoresistive mechanisms for responsive and adaptable sensor systems.",
            icon: HiOutlineChip,
        },
        {
            title: "Soft Robotics",
            description:
                "Investigating compliant robotic systems, soft actuators, and their applications in adaptive and intelligent robotics.",
            icon: HiOutlineCog,
        },
        {
            title: "Smart Multifunctional Materials",
            description:
                "Studying advanced materials that integrate multiple functional properties for sensing and actuation.",
            icon: HiOutlineLightBulb,
        },
        {
            title: "Noise-Resilient Sensing & Control",
            description:
                "Exploring robust sensing, measurement, and control strategies for systems operating in vibrational environments.",
            icon: HiOutlineAdjustments,
        },
        {
            title: "Wearable Electronics & Intelligent Sensing",
            description:
                "Investigating wearable electronic systems and intelligent sensing technologies for practical applications.",
            icon: HiOutlineDeviceMobile,
        },
    ];

    return (
        <section
            id="research"
            className="scroll-mt-24 bg-white py-14 md:py-28"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <div className="mb-12">

                    <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F]">
                        Research Interests
                    </h2>

                    <div className="w-16 h-1 bg-[#3B82F6] rounded-full mt-4" />
                </div>

                {/* Research Interests Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {interests.map((interest) => {
                        const Icon = interest.icon;

                        return (
                            <div
                                key={interest.title}
                                className="group h-full rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-[#3B82F6]/40 hover:shadow-md"
                            >
                                {/* Icon */}
                                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#F5F7FA] text-[#1E3A5F] mb-5 group-hover:bg-blue-50 transition-colors">
                                    <Icon className="text-2xl" />
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-semibold text-[#1E3A5F] mb-3">
                                    {interest.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    {interest.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default ResearchInterests;
