import { NavLink } from "react-router"
import chevronIcon from '/images/icon-chevron.svg'
import { planetColors } from "../constants/planetColors";
import bgStars from '/images/background-stars.svg'

export default function MobileMenu({ planets, closeMenu }) {
    return (
        <div className="fixed inset-0 top-26.25 bg-space-blue overflow-y-auto md:hidden z-50"
             style={{
                backgroundImage: `url(${bgStars})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
             }}
        >
            <ul className="flex flex-col relative py-4">
                {planets.map((planet) => {
                    const color = planetColors[planet.name.toLowerCase()];
                    
                    return (
                        <li key={planet.name}>
                            <NavLink 
                                to={`/${planet.name.toLowerCase()}`}
                                onClick={closeMenu}
                                style = {({ isActive}) => ({
                                    borderBottom: isActive 
                                        ? `4px solid ${color}` 
                                        :`1px solid rgba(255, 255, 255, 0.1)`,
                                    color: isActive ? color : "white"
                                })}
                                className="flex justify-between items-center py-6 px-6 transition-colors duration-200 hover:bg-white/5 group"
                            >
                            <div className="flex items-center gap-6">
                                <div 
                                    className="w-5 h-5 rounded-full" 
                                    style = {{ backgroundColor: color }}
                                >
                                </div>
                                <span 
                                    className="text-xl font-bold tracking-wider uppercase"
                                > {planet.name}</span>
                            </div>
                            <img src={chevronIcon} alt="chevron icon" className="w-2 group-hover:translate-x-1" />
                            </NavLink>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}