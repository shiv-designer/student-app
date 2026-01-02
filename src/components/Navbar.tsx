import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="bg-blue-600 py-4 text-white">
            <div className="container flex items-center justify-between gap-4">
                <div className="font-bold text-xl">Student App</div>
                <div className="space-x-4">
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;