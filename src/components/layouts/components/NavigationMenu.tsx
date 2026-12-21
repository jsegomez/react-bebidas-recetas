import { NavLink } from "react-router-dom";

export default function NavigationMenu() {
    const getLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `rounded-lg px-4 py-2 font-bold shadow-lg backdrop-blur-sm transition-colors ${
            isActive
                ? "bg-orange-500 text-white"
                : "bg-slate-950/60 text-white hover:bg-slate-700"
        }`;

    return (
        <nav>
            <ul className="flex space-x-4">
                <li>
                    <NavLink to="/" className={getLinkClasses}>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/favoritos" className={getLinkClasses}>
                        Favoritos
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}