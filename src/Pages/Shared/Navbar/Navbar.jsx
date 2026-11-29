import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Publications", path: "/publications" },
        { name: "Academic Activities", path: "/academic-activities" }
    ];

    const linkClass = (path) => {
        const isActive =
            path === "/"
                ? location.pathname === "/" && !location.hash
                : path.startsWith("/#")
                    ? location.pathname === "/" && location.hash === path.slice(1)
                    : location.pathname === path;

        return `text-sm font-medium transition-colors duration-200 ${isActive
                ? "text-gray-900 md:text-white font-semibold"
                : "text-gray-600 hover:text-[#1E3A5F]"
            }`;
    };

    return (
        <div className="navbar sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 md:px-8 lg:px-16">

            {/* Logo / Nickname */}
            <div className="flex-1">
                <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-bold tracking-tight text-[#1E3A5F] ml-5 md:ml-0"
                >
                    Adib<span className="text-blue-500">.</span>
                </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex">
                <ul className="menu menu-horizontal items-center gap-5 px-1">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <NavLink
                                to={link.path}
                                className={() => linkClass(link.path)}
                            >
                                {link.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
                <button
                    type="button"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen(!isOpen)}
                    className="btn btn-ghost text-[#1E3A5F]"
                >
                    {isOpen ? (
                        <HiOutlineX size={24} />
                    ) : (
                        <HiOutlineMenuAlt3 size={24} />
                    )}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-md lg:hidden">
                    <ul className="menu w-full p-4 gap-2">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={linkClass(link.path)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Navbar;
