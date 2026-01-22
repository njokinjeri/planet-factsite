import { useState } from "react"
import { NavLink } from "react-router"
import { planetColors } from "../constants/planetColors"
import MobileMenu from "./MobileMenu"
import hamburgerIcon from "/images/icon-hamburger.svg"
import bgStars from '/images/background-stars.svg'

export default function Navigation({ planets }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="sticky top-0 bg-space-blue lg:bg-transparent z-50 text-white font-spartan flex justify-between p-6 border-b border-white/20"
            style={{
                backgroundImage: `url(${bgStars})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <h1 className="text-4xl font-antonio font-bold">THE PLANETS</h1>
            <ul className="hidden md:flex">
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
                className="md:hidden cursor-pointer" 
                onClick={() => setIsOpen(!isOpen)}
            >
                <img 
                    src={hamburgerIcon} 
                    alt="menu"
                    className={`${isOpen ? "opacity-25" : "opacity-100"}`}
                 />
            </button>
            {isOpen && 
                <MobileMenu 
                    planets={planets} 
                    closeMenu={() => setIsOpen(false)} 
                />}
        </nav>        
        
    )
}