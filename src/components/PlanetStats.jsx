export default function PlanetStats({ planet }) {

    const stats = [
        {label: "ROTATION TIME", value: planet.rotation},
        {label: "REVOLUTION TIME", value: planet.revolution},
        {label: "RADIUS", value: planet.radius},
        {label: "AVERAGE TEMP.", value: planet.temperature}
    ]
    return (
        <section className="w-full flex flex-col justify-center gap-4 md:flex-row md:gap-3 lg:gap-7">
            {stats.map((stat) => (
                <div key={stat.label} className="w-full md:flex-1 h-16 md:h-28 border-2 py-2 px-6 tracking-wider border-gray-600 
                                        flex justify-between items-center hover:border-gray-400 
                                         md:p-8 md:flex-col md:justify-center md:items-start transition-all">
                    <h3 className="font-spartan text-base text-stone-400 font-bold md:text-[11px] md:tracking-[1px] md:leading-relaxed">{stat.label}</h3>
                    <p className="font-antonio text-2xl uppercase">{stat.value}</p>
                </div>
            ))}
        </section>
    )
}

