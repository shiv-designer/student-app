import { NavLink } from "react-router-dom";

const Navbar = () => {

    const navLinks = [
        { route: "/", title: "Home" },
        { route: "/about", title: "About" },
        { route: "/contact", title: "Contact" },
    ]

    return (
        <nav className="bg-blue-600 py-4 text-white">
            <div className="container flex items-center justify-between gap-4">
                <div className="font-bold text-xl">Student App</div>
                <div className="space-x-4">
                    {navLinks.map((item) => (
                        <NavLink
                            key={item.route}
                            to={item.route}
                            className={({ isActive }) =>
                                isActive ? "font-bold underline" : ""
                            }
                        >
                            {item.title}
                        </NavLink>
                    ))}
                </div>
            </div>
        </nav >
    )
}

export default Navbar;