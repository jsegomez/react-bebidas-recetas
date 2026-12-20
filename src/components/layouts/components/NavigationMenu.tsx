import { NavLink } from "react-router-dom";

export default function NavigationMenu() {
    return (
        <nav>
            <ul className="flex space-x-4">
                <li>
                    <NavLink to="/"
                        className={({ isActive }) => isActive ? "text-orange-500 font-bold" : "text-white font-bold"}
                    >Home</NavLink>
                </li>
                <li>
                    <NavLink to="/favoritos"
                        className={({ isActive }) => isActive ? "text-orange-500 font-bold" : "text-white font-bold"}
                    >Favoritos</NavLink>
                </li>
            </ul>
        </nav>
    )
}