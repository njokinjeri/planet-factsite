import { useParams } from "react-router"
import { useState } from "react"
import PlanetTabs from "../components/PlanetTabs";
import PlanetImage from "../components/PlanetImage";
import PlanetStats from "../components/PlanetStats";
import sourceIcon from "/images/icon-source.svg"

export default function PlanetDetail({ planets }) {
    let { name } = useParams();
    const [currentTab, setCurrentTab] = useState("overview")

    const currentPlanet = planets.find(
        (p) => p.name.toLowerCase() === name.toLowerCase()
    )

    if (!currentPlanet) return <div>Planet not found</div>

    const content = currentPlanet[currentTab].content
    const source = currentPlanet[currentTab].source
    
    return (
        <main className="relative p-4 text-white z-0">
            <PlanetImage 
                images={currentPlanet.images}
                currentTab={currentTab}
                name={currentPlanet.name}
            />
            <div>
                <h1>{currentPlanet.name}</h1>
                <p>{content}</p>
                <div>
                    <p>Source :</p>
                    <a 
                        href={source}
                        target="_blank"
                        rel="noopener noreferrer"
                    > Wikipedia
                    </a>
                    <img src={sourceIcon} alt="source icon" />
                </div>
            </div>
            <PlanetTabs 
                currentTab={currentTab} 
                setCurrentTab={setCurrentTab} 
                planetName={currentPlanet.name}
            />
            <PlanetStats planet={currentPlanet} />
        </main>
    )
}