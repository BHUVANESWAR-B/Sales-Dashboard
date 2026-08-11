function Sidebar({ activeTab, setActiveTab }) {
    const menuItems = [
        "Overview",
        "Products",
        "Customers",
        "Regions",
        "Reports",
    ];

    return (
        <div className="sidebar">
            <h2>Sales Dashboard</h2>

            <ul>
                {menuItems.map((item) => (
                    <li
                        key={item}
                        onClick={() => setActiveTab(item)}
                        className={activeTab === item ? "active-menu" : ""}
                        style={{ cursor: "pointer" }}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Sidebar;