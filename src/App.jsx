import { Routes, Route, Navigate } from "react-router"
import { useState, useEffect } from "react"
import PlanetDetail from "./pages/PlanetDetail"
import Navigation from "./components/Navigation"
import AnimatedBackground from "./components/AnimatedBackground"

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

    if (loading) return <div>Loading Universe...</div>
    
    return (
    <>
    <AnimatedBackground />
    <Navigation planets={planets}/>
      <Routes>
        <Route path="/" element={<Navigate to="/earth" replace />} />
        <Route path="/:name" element={<PlanetDetail planets={planets} />} />
      </Routes>
    </>
  )
}