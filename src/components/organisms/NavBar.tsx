import { Link, useLocation } from "react-router-dom";

export default function NavBar() {

    const location = useLocation();
    const navItems = ['Dashboard'];

    return (

        <nav className="bg-white">
            <div className="max-w-7xl mx-auto px-3">
                <div className="flex items-center h-14 space-x-6">
                    {navItems.map((item, idx) => {
                        const isActive = location.pathname === `/${item.toLowerCase()}`;
                        return (
                            <Link
                                key={idx}
                                to={`/${item.toLowerCase()}`}
                                className={`text-sm font-medium px-3 py-2  ${isActive
                                        ? 'text-black border-b-2 border-blue-700'
                                        : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                {item}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>

    )
}