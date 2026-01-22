import { Routes, Route, Navigate } from "react-router"
import { useState, useEffect } from "react"
import PlanetDetail from "./pages/PlanetDetail"
import Navigation from "./components/Navigation"
import AnimatedBackground from "./components/AnimatedBackground"
import AstronautLoader from "./components/AstronautLoader"

export default function App() {
    const [planets, setPlanets] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('data/planets.json')
        .then(response => response.json())
        .then(data => {
            setPlanets(data)
            setLoading(false)
        })
        .catch((error) => console.error("Error fetching planets:", error))
    }, []);
    
    return (
        <div className="relative w-full min-h-screen">
            <AnimatedBackground />
            {loading && <AstronautLoader />}
            {!loading && (
                <>
                    <Navigation planets={planets}/>
                    <Routes>
                        <Route path="/" element={<Navigate to="/earth" replace />} />
                        <Route path="/:name" element={<PlanetDetail planets={planets} />} />
                    </Routes>
                </>
            )}
        </div>
    )
}