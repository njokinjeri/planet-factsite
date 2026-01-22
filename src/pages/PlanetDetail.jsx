import { useParams } from "react-router"

export default function PlanetDetail({ planets }) {
    const { name } = useParams();

    const currentPlanet = planets.find(
        (p) => p.name.toLowerCase() === name.toLowerCase()
    )

    if (!currentPlanet) {
        return <div>Planet not found</div>
    }
    
    return (
        <div>
            <h1>{currentPlanet.name}</h1>
        </div>
    )
}