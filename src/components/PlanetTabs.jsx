import { planetColors } from "../constants/planetColors"

export default function PlanetTabs({ currentTab, setCurrentTab, planetName }) {
    const activeColor = planetColors[planetName.toLowerCase()]

    const tabs = [
        { id: "overview", label: "OVERVIEW", num: "01"},
        { id: "structure", label: "INTERNAL STRUCTURE", num: "02"},
        { id: "geology", label: "SURFACE GEOLOGY", num: "03"}

    ]
    return (
        <div>
            {tabs.map((tab) => {
                const isActive = currentTab === tab.id;
                return (
                    <button 
                        key={tab.id}
                        onClick={() => setCurrentTab(tab.id)}
                        className=""
                        style={{ 
                            backgroundColor: isActive ? activeColor : "transparent"
                        }}
                    >
                        <span>{tab.num}</span>
                        <span>{tab.label}</span>
                    </button>
                )
            })}
        </div>
    )
}