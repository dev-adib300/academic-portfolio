import { FaOrcid } from "react-icons/fa6";
import { SiGooglescholar } from "react-icons/si";
import { FiExternalLink } from "react-icons/fi";
import photo from '../../../assets/Adib.png';

const Banner = () => {
    const researchProfiles = [
        {
            name: "Google Scholar",
            icon: <SiGooglescholar />,
            link: "https://scholar.google.com/citations?user=8I3OVJgAAAAJ&hl=en",
        },
        {
            name: "ORCID",
            icon: <FaOrcid />,
            link: "https://orcid.org/0009-0002-6809-8043",
        },
        {
            name: "SciProfiles",
            icon: <FiExternalLink />,
            link: "https://sciprofiles.com/profile/adib",
        },
    ];

    return (
        <section
            id="home"
            className="bg-white py-14 md:py-28"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">

                    {/* Left: Academic Introduction */}
                    <div className="order-2 lg:order-1 text-center lg:text-left">

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1E3A5F] leading-tight">
                            Md. Adib Chowdhury
                        </h1>

                        <h2 className="mt-5 text-lg sm:text-xl font-medium text-gray-700">
                            Undergraduate Student
                        </h2>

                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mt-3">
                            Department of Electrical and Electronic Engineering
                            <br />
                            Barishal Engineering College
                            <br />
                            Faculty of Engineering and Technology,
                            University of Dhaka, Bangladesh
                        </p>

                        {/* Research Profile Links */}
                        <p className="text-sm sm:text-base text-gray-600 mt-5">Research Profile Links:</p>
                        <div className="mt-2 flex flex-wrap justify-center lg:justify-start gap-3">
                            {researchProfiles.map((profile) => (
                                <a
                                    key={profile.name}
                                    href={profile.link || undefined}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-disabled={!profile.link}
                                    onClick={(e) => {
                                        if (!profile.link) e.preventDefault();
                                    }}
                                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-gray-200 text-sm font-medium transition-all duration-200 ${profile.link
                                        ? "text-[#1E3A5F] hover:border-[#1E3A5F] hover:bg-[#F5F7FA]"
                                        : "text-gray-400 cursor-not-allowed"
                                        }`}
                                >
                                    {profile.icon}
                                    {profile.name}
                                    <FiExternalLink className="text-xs opacity-60" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right: Professional Portrait */}
                    <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                        <div className="relative w-64 sm:w-72 lg:w-88">
                            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl border-2 border-[#1E3A5F]/15" />

                            <img
                                src={photo}
                                alt="Portrait of Md. Adib Chowdhury"
                                className="relative w-full aspect-[4/5] object-cover rounded-xl shadow-md bg-[#F5F7FA]"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Banner;
