import {
  HiOutlineCode,
  HiOutlineChip,
} from "react-icons/hi";

import { FiGitBranch } from "react-icons/fi";

const TechnicalSkills = () => {
    const skillCategories = [
        {
            title: "Programming",
            icon: HiOutlineCode,
            skills: ["Python", "JavaScript", "C"],
        },
        {
            title: "Engineering Tools",
            icon: HiOutlineChip,
            skills: ["Proteus", "Arduino", "AutoCAD"],
        },
        {
            title: "Version Control",
            icon: FiGitBranch,
            skills: ["Git", "GitHub"],
        },
    ];

    return (
        <section
            id="skills"
            className="scroll-mt-24 bg-white py-16 md:py-24"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <div className="mb-12">

                    <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F]">
                        Technical Skills
                    </h2>

                    <div className="w-16 h-1 bg-[#3B82F6] rounded-full mt-4" />

                    <p className="mt-5 text-gray-600 max-w-3xl leading-relaxed">
                        Programming languages and engineering tools
                        relevant to my academic work and technical
                        development.
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {skillCategories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <div
                                key={category.title}
                                className="bg-[#F5F7FA] border border-gray-200 rounded-xl p-6 sm:p-7"
                            >
                                {/* Category Heading */}
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-blue-100 text-[#1E3A5F]">
                                        <Icon className="text-2xl" />
                                    </div>

                                    <h3 className="text-lg font-semibold text-[#1E3A5F]">
                                        {category.title}
                                    </h3>
                                </div>

                                {/* Skill Badges */}
                                <div className="flex flex-wrap gap-2.5">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="inline-flex items-center rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default TechnicalSkills;
