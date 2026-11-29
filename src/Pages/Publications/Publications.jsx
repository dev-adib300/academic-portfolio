import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import { publications } from "../../data/publications";

const Publications = () => {
    const [activeFilter, setActiveFilter] = useState("All");

    const filters = [
        { label: "All", value: "All" },
        { label: "Journal Articles", value: "Journal Article" },
        { label: "Book Chapters", value: "Book Chapter" },
        { label: "Manuscripts", value: "Manuscript" },
    ];

    const filteredPublications =
        activeFilter === "All"
            ? publications
            : publications.filter(
                (item) => item.type === activeFilter
            );

    const statusStyles = {
        Published: "bg-green-50 text-green-700 border-green-200",
        Accepted: "bg-blue-50 text-blue-700 border-blue-200",
        "Under Review": "bg-amber-50 text-amber-700 border-amber-200",
        "In Preparation": "bg-gray-100 text-gray-600 border-gray-200",
    };

    return (
        <main className="bg-[#F5F7FA] min-h-screen py-10 md:py-20">
            <div className="max-w-5xl mx-auto px-5 sm:px-8">

                {/* Back to Homepage */}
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
                        Publications
                    </h1>

                    <div className="w-16 h-1 bg-[#3B82F6] rounded-full mt-4" />

                    <p className="mt-5 text-gray-600 leading-relaxed max-w-3xl">
                        A comprehensive list of my scholarly contributions,
                        including journal articles, book chapters, and
                        manuscripts at different stages of development.
                    </p>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {filters.map((filter) => (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() => setActiveFilter(filter.value)}
                            aria-pressed={activeFilter === filter.value}
                            className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${activeFilter === filter.value
                                    ? "bg-[#1E3A5F] text-white border-[#1E3A5F]"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-[#1E3A5F]"
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Publication Entries */}
                <div className="space-y-5">
                    {filteredPublications.map((item) => (
                        <article
                            key={item.id}
                            className="bg-white border border-gray-200 rounded-xl p-5 sm:p-7"
                        >
                            <div className="flex flex-wrap gap-3 items-center mb-4">
                                <span className="text-xs font-semibold uppercase tracking-wide text-[#3B82F6]">
                                    {item.type}
                                </span>

                                <span
                                    className={`px-3 py-1 rounded-full border text-xs font-medium ${statusStyles[item.status] ||
                                        "bg-gray-100 text-gray-600 border-gray-200"
                                        }`}
                                >
                                    {item.status}
                                </span>
                            </div>

                            <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#1E3A5F]">
                                {item.title}
                            </h2>

                            <p className="mt-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                                {item.authors}
                            </p>

                            {item.journal && (
                                <p className="mt-2 text-sm text-gray-500 italic">
                                    {item.journal}
                                    {item.year && ` (${item.year})`}
                                </p>
                            )}

                            {item.note && (
                                <p className="mt-2 text-sm text-gray-500">
                                    {item.note}
                                </p>
                            )}

                            {(item.doi || item.url) && (
                                <div className="flex flex-wrap gap-5 mt-5 pt-4 border-t border-gray-100">
                                    {item.doi && (
                                        <a
                                            href={`https://doi.org/${item.doi}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A5F] hover:text-blue-600"
                                        >
                                            DOI <FiExternalLink />
                                        </a>
                                    )}

                                    {item.url && (
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A5F] hover:text-blue-600"
                                        >
                                            View Publication <FiExternalLink />
                                        </a>
                                    )}
                                </div>
                            )}
                        </article>
                    ))}

                    {filteredPublications.length === 0 && (
                        <p className="text-center text-gray-500 py-12">
                            No publications found in this category.
                        </p>
                    )}
                </div>

            </div>
        </main>
    );
};

export default Publications;
