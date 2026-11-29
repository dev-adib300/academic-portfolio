const Footer = () => {
    return (
        <footer className="bg-[#1E3A5F] py-6 px-5 sm:px-8">
            <div className="max-w-7xl mx-auto text-center">
                <p className="text-sm text-gray-200">
                    All Rights Reserved by Adib © {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
