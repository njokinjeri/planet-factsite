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
        <main className="w-full max-w-300 relative mx-auto p-6 text-white grid grid-cols-1
                        md:grid-cols-2 md:gap-x-10 md:gap-y-4
                        xl:grid-cols-[2fr_1fr] xl:grid-rows-[auto_auto] xl:gap-x-20">
            <div className="flex justify-center items-center py-12
                            md:col-span-2
                            xl:col-span-1 xl:row-span-2">
                <PlanetImage 
                    images={currentPlanet.images}
                    currentTab={currentTab}
                    name={currentPlanet.name}
                />
            </div>
            <div className="flex flex-col items-center text-center gap-4
                            md:items-start md:text-left
                            xl:col-start-2 xl:pt-20">
                <h1 className="text-5xl font-antonio font-bold uppercase pb-4">{currentPlanet.name}</h1>
                <p className="w-full md:h-40 font-spartan text-lg leading-8 text-gray-300 mb-8">{content}</p>
                <div className="font-spartan text-base tracking-wide flex items-center gap-2 opacity-50 md:py-4">
                    <span>Source :</span>
                    <a 
                        href={source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 font-bold underline decoration-2 text-gray-400 hover:text-white"
                    > Wikipedia
                        <img 
                            src={sourceIcon} alt="source icon" 
                            className="size-3.5" 
                        />
                    </a>
                </div>
            </div>
            <div className="w-full md:flex md:items-center xl:col-start-2 xl:mt-auto">
                <PlanetTabs 
                    currentTab={currentTab} 
                    setCurrentTab={setCurrentTab} 
                    planetName={currentPlanet.name}
                />
            </div>
            <div className="col-span-1 md:col-span-2 xl:col-span-2 mt-8">
                <PlanetStats planet={currentPlanet} />
            </div>
        </main>
    )
}