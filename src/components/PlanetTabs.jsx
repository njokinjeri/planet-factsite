import { planetColors } from "../constants/planetColors"

export default function PlanetTabs({ currentTab, setCurrentTab, planetName }) {
    const activeColor = planetColors[planetName.toLowerCase()]

    const tabs = [
        { id: "overview", label: "OVERVIEW", mobileLabel: "OVERVIEW", num: "01"},
        { id: "structure", label: "INTERNAL STRUCTURE", mobileLabel: "STRUCTURE", num: "02"},
        { id: "geology", label: "SURFACE GEOLOGY", mobileLabel:"SURFACE", num: "03"}

    ]
    return (
        <div className="w-full absolute top-0 left-0 right-0 flex justify-center md:flex-col md:gap-4
                        border-b-2 border-white/20 md:relative md:border-none">
            {tabs.map((tab) => {
                const isActive = currentTab === tab.id;
                return (
                    <button 
                        key={tab.id}
                        onClick={() => setCurrentTab(tab.id)}
                        style={{'--active-color': activeColor}}
                        className={`relative cursor-pointer tracking-widest text-sm 
                                    font-bold uppercase transition-all duration-200
                                    pt-4 pb-4 -mb-px flex-1 md:flex md:gap-4 md:pl-8
                                    md:outline md:outline-white/20 hover:md:bg-white/10 focus:outline-none
                                    focus:hover:text-white md:focus:text-space-blue
                                     ${isActive ? 'text-white' : 'text-white/70 hover:text-white'}
                                     ${isActive ? 'border-b-4 border-(--active-color)' : 'border-b-4 border-transparent'}
                                     ${isActive ? 'md:bg-(--active-color)' : 'md:bg-transparent'}
                                     `}
                    >
                        <span className="hidden opacity-50 font-extrabold md:inline-block">{tab.num}</span>
                        <span className="md:hidden">{tab.mobileLabel}</span>
                        <span className="hidden md:inline-block">{tab.label}</span>
                    </button>
                )
            })}
        </div>
    )
}