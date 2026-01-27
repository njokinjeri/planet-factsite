export default function PlanetImage({ images, currentTab, name}) {
    return (
        <div className="w-full h-80 max-w-70 md:max-w-80 xl:max-w-96 flex justify-center items-center py-12">
            {currentTab === "overview" && 
                <img src={images.planet} alt={name} />}
            {currentTab === "structure" && <img src={images.internal} alt={`${name} internal`} />}
            {currentTab === "geology" && (
                <div className="relative flex justify-center items-center group">
                    <img src={images.planet} alt={name} />
                    <img 
                        src={images.geology} 
                        className="absolute w-1/2  md:w-40 top-1/2 left-1/2 -rotate-40 hover:scale-125
                                    transition-all duration-500 ease-out cursor-pointer" 
                        alt={`${name} geology`} />
                </div>
            )}
        </div>
    )
}