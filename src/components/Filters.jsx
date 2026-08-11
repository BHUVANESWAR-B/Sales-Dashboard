function Filters({
    selectedYear,
    setSelectedYear,
    selectedRegion,
    setSelectedRegion,
    selectedCategory,
    setSelectedCategory,
}) {
    return (
        <div className="filters-container">

            <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
            >
                <option value="2024">2024</option>
                <option value="2025">2025</option>
            </select>

            <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
            >
                <option>All Regions</option>
                <option>North</option>
                <option>South</option>
                <option>East</option>
                <option>West</option>
            </select>

            <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
            >
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Accessories</option>
                <option>Office</option>
            </select>

        </div>
    );
}

export default Filters;