export default function PlanetImage({ images, currentTab, name}) {
    return (
        <div>
            {currentTab === "overview" && <img src={images.planet} alt={name} />}
            {currentTab === "structure" && <img src={images.internal} alt={`${name} internal`} />}
            {currentTab === "geology" && (
                <div className="geology-view">
                    <img src={images.planet} alt={name} />
                    <img src={images.geology} className="geology-overlay" alt={`${name} geology`} />
                </div>
            )}
        </div>
    )
}