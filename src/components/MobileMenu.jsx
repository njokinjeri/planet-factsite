import { NavLink } from "react-router"
import chevronIcon from '/images/icon-chevron.svg'
import { planetColors } from "../constants/planetColors";

export default function MobileMenu({ planets, closeMenu }) {
    return (
        <div>
            <ul>
                {planets.map((planet) => {
                    const color = planetColors[planet.name.toLowerCase()];
                    
                    return (
                        <li key={planet.name}>
                            <NavLink 
                                to={`/${planet.name.toLowerCase()}`}
                                onClick={closeMenu}
                            >
                            <div className="flex items-center gap-6">
                                <div 
                                    className="w-5 h-5 rounded-full" 
                                    style = {{ backgroundColor: color }}
                                >
                                </div>
                                <span>{planet.name}</span>
                            </div>
                            <img src={chevronIcon} alt="chevron icon" />
                            </NavLink>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}