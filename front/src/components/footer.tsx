const Footer = () => {
    return (
    <footer className="text-chocolate w-full">
        <div className="sm:flex sm:justify-between">
            <div className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
                <img src="/Logo Market.png" className="h-15 w-15" alt="Market Logo" />
                <span className="text-heading self-center text-2xl font-semibold whitespace-nowrap">Tech Market</span>
            </div>
            <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0">
                <li>
                    <a href="#" className="text-chocolate hover:underline me-4 md:me-6">About</a>
                </li>
                <li>
                    <a href="#" className="text-chocolate hover:underline me-4 md:me-6">Privacy Policy</a>
                </li>
                <li>
                    <a href="#" className="text-chocolate hover:underline me-4 md:me-6">Licensing</a>
                </li>
                <li>
                    <a href="#" className="text-chocolate hover:underline">Contact</a>
                </li>
            </ul>
        </div>
        <hr className="my-6 border-default sm:mx-auto lg:my-8" />
        <span className="text-chocolate block text-sm text-body sm:text-center">© 2025 <a className="hover:underline">Tech Market™</a>. All Rights Reserved.</span>
    </footer>
    )
}
export default Footer;