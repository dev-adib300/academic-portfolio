
import { HiOutlineAcademicCap } from "react-icons/hi";

const AcademicBackground = () => {
    const education = [
        {
            id: 1,
            degree: "Bachelor of Science in Electrical and Electronic Engineering",
            institution: "Barishal Engineering College",
            affiliation:
                "Faculty of Engineering and Technology, University of Dhaka",
            board: "",
            year: "Present",
        },
        {
            id: 2,
            degree: "Higher Secondary Certificate (HSC)",
            institution: "Dania College",
            affiliation: "",
            board: "Dhaka Board, Bangladesh",
            year: "2023",
        },
        {
            id: 3,
            degree: "Secondary School Certificate (SSC)",
            institution: "Baghapur High School",
            affiliation: "",
            board: "Dhaka Board, Bangladesh",
            year: "2021",
        },
    ];

    return (
        <section
            id="education"
            className="scroll-mt-24 bg-white py-16 md:py-24"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <div className="mb-12">

                    <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F]">
                        Academic Background
                    </h2>

                    <div className="w-16 h-1 bg-[#3B82F6] rounded-full mt-4" />
                </div>

                {/* Education Timeline */}
                <div className="relative max-w-4xl">

                    {/* Vertical Timeline Line */}
                    <div className="absolute left-5 top-5 bottom-5 w-px bg-gray-200" />

                    <div className="space-y-8">
                        {education.map((item) => (
                            <div
                                key={item.id}
                                className="relative flex items-start gap-6 sm:gap-8"
                            >
                                {/* Timeline Icon */}
                                <div className="relative z-10 flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-[#1E3A5F] text-white shadow-sm">
                                    <HiOutlineAcademicCap className="text-xl" />
                                </div>

                                {/* Education Information */}
                                <div className="flex-1 min-w-0 bg-[#F5F7FA] border border-gray-200 rounded-xl p-5 sm:p-7">

                                    <div className="flex flex-wrap items-center gap-3 mb-3">
                                        <span className="text-sm font-semibold text-[#3B82F6]">
                                            {item.year}
                                        </span>
                                    </div>

                                    <h3 className="text-lg sm:text-xl font-semibold text-[#1E3A5F] leading-snug">
                                        {item.degree}
                                    </h3>

                                    <p className="mt-3 text-base font-medium text-gray-700">
                                        {item.institution}
                                    </p>

                                    {item.affiliation && (
                                        <p className="mt-1 text-sm sm:text-base text-gray-600 leading-relaxed">
                                            {item.affiliation}
                                        </p>
                                    )}

                                    {item.board && (
                                        <p className="mt-1 text-sm text-gray-500">
                                            {item.board}
                                        </p>
                                    )}

                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AcademicBackground;
