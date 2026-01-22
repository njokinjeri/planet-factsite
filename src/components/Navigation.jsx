import { useState } from "react"
import { NavLink } from "react-router"
import { planetColors } from "../constants/planetColors"
import MobileMenu from "./MobileMenu"
import hamburgerIcon from "/images/icon-hamburger.svg"

export default function Navigation({ planets }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="text-white">
            <h1>THE PLANETS</h1>
            <ul>
                {planets.map((planet) => {
                    const color = planetColors[planet.name.toLowerCase()] || "white"
                    return (
                        <li key={planet.name}>
                            <NavLink 
                                to={`/${planet.name.toLowerCase()}`}
                                style = {({ isActive}) => ({
                                    borderBottomColor: isActive ? color : "transparent"
                                })}
                                className="border-b-4 pb-1 uppercase font-bold transition-colors duration-200"
                            >
                            {planet.name.toUpperCase()}
                        </NavLink>
                    </li>
                    )
                })}
            </ul>
            <button 
                className="md:hidden" 
                onClick={() => setIsOpen(!isOpen)}
            >
                <img src={hamburgerIcon} alt="menu" />
            </button>
            {isOpen && 
                <MobileMenu 
                    planets={planets} 
                    closeMenu={() => setIsOpen(false)} 
                />}
        </nav>
    )
}