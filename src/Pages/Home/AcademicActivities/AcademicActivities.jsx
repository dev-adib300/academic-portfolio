// import { Link } from "react-router-dom";
import {
    // FiArrowRight,
    FiExternalLink,
} from "react-icons/fi";

import { academicActivities } from "../../../data/academicActivities";

const AcademicActivities = () => {
    const latestActivities = [...academicActivities]
        .sort((a, b) => b.year - a.year)
        .slice(0, 3);

    return (
        <section
            id="academic-activities"
            className="scroll-mt-24 bg-[#F5F7FA] py-10 md:py-24"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <div className="mb-10">

                    <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F]">
                        Academic Activities
                    </h2>

                    <div className="w-16 h-1 bg-[#3B82F6] rounded-full mt-4" />

                    <p className="mt-5 text-gray-600 max-w-3xl leading-relaxed">
                        A selection of my academic activities, competitions, and recognitions.
                    </p>
                </div>

                {/* Activities Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {latestActivities.map((item) => (
                        <article
                            key={item.id}
                            className="flex flex-col bg-white border border-gray-200 rounded-xl p-6 hover:border-[#3B82F6]/40 transition-colors duration-200"
                        >
                            {/* Category */}
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                <span className="text-xs font-semibold uppercase tracking-wide text-[#3B82F6]">
                                    {item.recognition}
                                </span>
                            </div>

                            {/* Icon */}
                            {/* <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#F5F7FA] text-[#1E3A5F] mb-5">
                                <FiAward className="text-2xl" />
                            </div> */}

                            {/* Title */}
                            <h3 className="text-xl font-semibold text-[#1E3A5F] mb-3">
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-gray-600 leading-relaxed mb-5">
                                {item.description}
                            </p>

                            {/* Organizer */}
                            <p className="text-sm text-gray-700 mb-4">
                                {item.organizer}
                            </p>

                            {/* Date & Location */}
                            <div className="space-y-2 text-sm text-gray-500">
                                <div className="flex items-center gap-2">
                                    <span>{item.year}</span>
                                </div>

                                <div className="flex items-start gap-2">
                                    <span>{item.location}</span>
                                </div>
                            </div>

                            {/* Optional External Link */}
                            {item.link && (
                                <a
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-[#1E3A5F] hover:text-blue-600"
                                >
                                    View Details
                                    <FiExternalLink />
                                </a>
                            )}
                        </article>
                    ))}
                </div>

                {/* View All Button */}
                {/* <div className="mt-10 flex justify-center">
                    <Link
                        to="/academic-activities"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1E3A5F] text-white text-sm font-medium hover:bg-[#2C5282] transition-colors duration-200"
                    >
                        View All Activities
                        <FiArrowRight className="text-lg" />
                    </Link>
                </div> */}

            </div>
        </section>
    );
};

export default AcademicActivities;
