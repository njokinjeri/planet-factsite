export default function PlanetStats({ planet }) {
    return (
        <section>
            <div>
                <p>ROTATION TIME</p>
                <h3>{planet.rotation}</h3>
            </div>
            <div>
                <p>REVOLUTION TIME</p>
                <h3>{planet.revolution}</h3>
            </div>
            <div>
                <p>RADIUS</p>
                <h3>{planet.radius}</h3>
            </div>
            <div>
                <p>AVERAGE TEMP.</p>
                <h3>{planet.temperature}</h3>
            </div>
        </section>
    )
}