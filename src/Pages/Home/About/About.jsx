const About = () => {
    return (
        <section
            id="about"
            className="scroll-mt-24 bg-[#F5F7FA] py-10 md:py-24"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <div className="mb-10">

                    <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F]">
                        About Me
                    </h2>

                    <div className="w-16 h-1 bg-[#3B82F6] rounded-full mt-4" />
                </div>

                {/* Biography */}
                <div className="max-w-4xl">
                    <div className="flex items-start gap-4 mb-6">

                        <div className="space-y-5 text-gray-700 text-base sm:text-lg leading-8">
                            <p>
                                I am <span className="font-semibold text-gray-800">
                                    Md. Adib Chowdhury
                                </span>, an undergraduate student pursuing a
                                Bachelor of Science in Electrical and Electronic
                                Engineering at Barishal Engineering College,
                                affiliated with the Faculty of Engineering and
                                Technology, University of Dhaka, Bangladesh.
                            </p>

                            <p>
                                My academic and research interests include
                                intelligent sensing systems, soft robotics,
                                flexible and wearable electronics, smart
                                multifunctional materials, and noise-resilient
                                measurement and control technologies.
                            </p>

                            <p>
                                I have contributed to research on polypyrrole
                                nanocomposite-based piezoresistive sensors and
                                advanced materials for soft pneumatic actuators.
                                Through these experiences, I aim to strengthen
                                my research capabilities and explore new
                                approaches to intelligent engineering systems.
                            </p>

                            <p>
                                My long-term academic goal is to pursue advanced
                                studies and contribute to impactful research
                                in electrical engineering and related
                                interdisciplinary fields.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
