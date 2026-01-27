import { useState } from "react"
import { NavLink } from "react-router"
import { planetColors } from "../constants/planetColors"
import MobileMenu from "./MobileMenu"
import hamburgerIcon from "/images/icon-hamburger.svg"
import bgStars from '/images/background-stars.svg'

export default function Navigation({ planets }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="sticky top-0 bg-space-blue z-50 text-white font-spartan 
                    flex justify-between items-center p-8 border-b-2 border-white/20 
                    md:flex-col md:justify-center md:gap-8 xl:flex-row xl:justify-between"
            style={{
                backgroundImage: `url(${bgStars})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <h1 className="text-4xl font-antonio font-bold md:pb-2">THE PLANETS</h1>
            <ul className="hidden md:flex">
                {planets.map((planet) => {
                    const color = planetColors[planet.name.toLowerCase()] || "white"
                    return (
                        <li key={planet.name}>
                            <NavLink 
                                to={`/${planet.name.toLowerCase()}`}
                                style = {({ isActive}) => ({
                                    borderBottomColor: isActive ? color : "transparent",
                                    color: isActive ? color : ""
                                })}
                                className="border-b-4 md:pb-8.5 xl:pb-11.25 px-5 uppercase text-gray-400 hover:text-white 
                                font-bold transition-colors duration-200"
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