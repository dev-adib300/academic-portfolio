// import { Link } from "react-router-dom";
import { FiExternalLink } from "react-icons/fi";
import { publications } from "../../../../src/data/publications";

const LatestPublications = () => {
    const latestPublications = publications.slice(0, 3);

    const statusStyles = {
        Published: "bg-green-50 text-green-700 border-green-200",
        Accepted: "bg-blue-50 text-blue-700 border-blue-200",
        "Under Review": "bg-amber-50 text-amber-700 border-amber-200",
        "In Preparation": "bg-gray-100 text-gray-600 border-gray-200",
    };

    return (
        <section
            id="publications"
            className="scroll-mt-24 bg-[#F5F7FA] py-10 md:py-24"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <div className="mb-10">

                    <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F]">
                        Publications
                    </h2>

                    <div className="w-16 h-1 bg-[#3B82F6] rounded-full mt-4" />

                    <p className="mt-5 text-gray-600 max-w-3xl leading-relaxed">
                        My research contributions, including
                        journal articles, and book chapters.
                    </p>
                </div>

                {/* Publications List */}
                <div className="space-y-4">
                    {latestPublications.map((publication) => (
                        <article
                            key={publication.id}
                            className="bg-white border border-gray-200 rounded-xl p-5 sm:p-7 hover:border-[#3B82F6]/40 transition-colors duration-200"
                        >
                            {/* Type and Status */}
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                <span className="text-xs font-semibold uppercase tracking-wide text-[#3B82F6]">
                                    {publication.type}
                                </span>

                                <span
                                    className={`text-xs font-medium px-2.5 py-1 rounded-full border ${statusStyles[publication.status] ||
                                        "bg-gray-100 text-gray-600 border-gray-200"
                                        }`}
                                >
                                    {publication.status}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-lg sm:text-xl font-semibold text-[#1E3A5F] leading-snug">
                                {publication.title}
                            </h3>

                            {/* Authors */}
                            <p className="mt-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                                {publication.authors}
                            </p>

                            {/* Journal / Publisher */}
                            {publication.journal && (
                                <p className="mt-2 text-sm text-gray-500 italic leading-relaxed">
                                    {publication.journal}
                                    {publication.year && ` (${publication.year})`}
                                </p>
                            )}

                            {publication.note && (
                                <p className="mt-2 text-xs sm:text-sm text-gray-500">
                                    {publication.note}
                                </p>
                            )}

                            {/* Publication Links */}
                            {(publication.doi || publication.url) && (
                                <div className="flex flex-wrap gap-4 mt-5">
                                    {publication.doi && (
                                        <a
                                            href={`https://doi.org/${publication.doi}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A5F] hover:text-blue-600"
                                        >
                                            DOI <FiExternalLink />
                                        </a>
                                    )}

                                    {publication.url && (
                                        <a
                                            href={publication.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A5F] hover:text-blue-600"
                                        >
                                            View Publication <FiExternalLink />
                                        </a>
                                    )}
                                </div>
                            )}
                        </article>
                    ))}
                </div>

                {/* View All Publications Button */}
                {/* <div className="mt-10 flex justify-center">
                    <Link
                        to="/publications"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#1E3A5F] text-white text-sm font-medium hover:bg-[#2C5282] transition-colors duration-200"
                    >
                        View All Publications
                    </Link>
                </div> */}

            </div>
        </section>
    );
};

export default LatestPublications;
