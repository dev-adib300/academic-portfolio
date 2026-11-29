
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    FiArrowLeft,
    FiAward,
    FiCalendar,
    FiMapPin,
    FiExternalLink,
    FiFileText,
} from "react-icons/fi";

import { academicActivities } from "../../data/academicActivities";

const AcademicActivitiesPage = () => {
    const [activeFilter, setActiveFilter] = useState("All");

    const categories = [
        "All",
        ...new Set(academicActivities.map((item) => item.category)),
    ];

    const filteredActivities = [...academicActivities]
        .filter(
            (item) =>
                activeFilter === "All" ||
                item.category === activeFilter
        )
        .sort((a, b) => b.year - a.year);

    return (
        <main className="min-h-screen bg-[#F5F7FA] py-10 md:py-20">
            <div className="max-w-5xl mx-auto px-5 sm:px-8">

                {/* Back to Home */}
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#1E3A5F] mb-8"
                >
                    <FiArrowLeft />
                    Back to Home
                </Link>

                {/* Page Heading */}
                <div className="mb-10">

                    <h1 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F]">
                        Academic Activities & Recognition
                    </h1>

                    <div className="w-16 h-1 bg-[#3B82F6] rounded-full mt-4" />

                    <p className="mt-5 text-gray-600 leading-relaxed max-w-3xl">
                        A record of my academic participation,
                        research presentations, competitions,
                        professional development activities,
                        and recognitions.
                    </p>
                </div>

                {/* Activities */}
                <div className="space-y-5">
                    {filteredActivities.map((item) => (
                        <article
                            key={item.id}
                            className="bg-white border border-gray-200 rounded-xl p-5 sm:p-7"
                        >

                            <div className="flex flex-col sm:flex-row gap-5">

                                {/* Activity Image or Icon */}
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full sm:w-40 h-44 sm:h-32 object-cover rounded-lg shrink-0"
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className="w-14 h-14 shrink-0 flex items-center justify-center rounded-lg bg-[#F5F7FA] text-[#1E3A5F]">
                                        <FiAward className="text-2xl" />
                                    </div>
                                )}

                                {/* Activity Details */}
                                <div className="flex-1 min-w-0">
                                    <h2 className="text-lg sm:text-xl font-semibold text-[#1E3A5F]">
                                        {item.title}
                                    </h2>

                                    <p className="mt-2 text-sm text-gray-600">
                                        {item.description}
                                    </p>

                                    <div className="mt-5 space-y-2">
                                        <p className="text-sm text-gray-700">
                                            <span className="font-medium">
                                                Organizer:
                                            </span>{" "}
                                            {item.organizer}
                                        </p>

                                        {item.institution && (
                                            <p className="text-sm text-gray-600">
                                                {item.institution}
                                            </p>
                                        )}

                                        <span className="inline-flex items-center gap-2 text-sm text-gray-500">
                                            <FiCalendar />
                                            {item.year}
                                        </span>

                                        <p className="flex items-center gap-2 text-sm text-gray-500">
                                            <FiMapPin className="shrink-0" />
                                            {item.location}
                                        </p>
                                    </div>

                                    {/* Recognition */}
                                    {item.recognition && (
                                        <div className="mt-3">
                                            <p className="text-sm text-gray-700">
                                                <span className="font-medium text-[#1E3A5F]">
                                                    Recognition:
                                                </span>{" "}
                                                {item.recognition}
                                            </p>
                                        </div>
                                    )}

                                    {/* Optional Links */}
                                    <div className="flex flex-wrap gap-5 mt-3">
                                        {item.certificate && (
                                            <a
                                                href={item.certificate}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A5F] hover:text-blue-600"
                                            >
                                                <FiFileText />
                                                View Certificate
                                            </a>
                                        )}

                                        {item.link && (
                                            <a
                                                href={item.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A5F] hover:text-blue-600"
                                            >
                                                Details
                                                <FiExternalLink />
                                            </a>
                                        )}
                                    </div>

                                </div>
                            </div>
                        </article>
                    ))}

                    {filteredActivities.length === 0 && (
                        <p className="text-center text-gray-500 py-12">
                            No academic activities found in this category.
                        </p>
                    )}
                </div>

            </div>
        </main>
    );
};

export default AcademicActivitiesPage;
