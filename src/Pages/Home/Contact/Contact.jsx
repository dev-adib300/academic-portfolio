import {
    FiMail,
    FiMapPin,
    FiDownload,
    FiArrowUpRight,
} from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";

const Contact = () => {
    const contactDetails = [
        {
            title: "Academic Email",
            value: "adib07.duengg@bec.edu.bd",
            icon: FiMail,
            link: null,
        },
        {
            title: "LinkedIn Profile",
            value:
                "Md. Adib Chowdhury",
            icon: FaLinkedinIn,
            link: "https://www.linkedin.com/in/md-adib-chowdhury/",
        },
        {
            title: "Present Address",
            value: "Barishal, Bangladesh",
            icon: FiMapPin,
            link: null,
        },
    ];

    return (
        <section
            id="contact"
            className="scroll-mt-24 bg-[#F5F7FA] py-16 sm:py-20 lg:py-24"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <div className="mb-10">

                    <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F]">
                        Contact
                    </h2>

                    <div className="w-16 h-1 bg-[#3B82F6] rounded-full mt-4" />
                </div>

                {/* Contact Details and CV */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Contact Information */}
                    <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 sm:p-8">
                        <h3 className="text-xl font-semibold text-[#1E3A5F] mb-7">
                            Contact Information
                        </h3>

                        <div className="space-y-7">
                            {contactDetails.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className="flex items-start gap-4"
                                    >
                                        <div className="w-11 h-11 shrink-0 flex items-center justify-center bg-[#F5F7FA] rounded-lg text-[#1E3A5F]">
                                            <Icon className="text-xl" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm text-gray-500 mb-1">
                                                {item.title}
                                            </p>

                                            {item.link ? (
                                                <a
                                                    href={item.link}
                                                    target="_blank"
                                                    className="text-sm sm:text-base font-medium text-[#1E3A5F] hover:text-blue-600 break-words transition-colors"
                                                >
                                                    {item.value}
                                                    <FiArrowUpRight className="inline ml-1" />
                                                </a>
                                            ) : (
                                                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                                                    {item.value}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Download CV */}
                    {/* <div className="bg-[#1E3A5F] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-white/10 text-white mb-6">
                                <FiDownload className="text-2xl" />
                            </div>

                            <h3 className="text-xl font-semibold text-white mb-3">
                                Academic Curriculum Vitae
                            </h3>

                            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                                Download my academic CV for a detailed overview
                                of my education, research interests,
                                publications, and academic activities.
                            </p>
                        </div>

                        <a
                            href=""
                            download
                            className="mt-8 inline-flex items-center justify-center gap-2 bg-white text-[#1E3A5F] px-5 py-3 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors"
                        >
                            <FiDownload className="text-lg" />
                            Download CV
                        </a>
                    </div> */}

                </div>

            </div>
        </section>
    );
};

export default Contact;
