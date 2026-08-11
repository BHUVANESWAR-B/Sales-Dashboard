import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

import { regionData } from "../data/salesData";

const COLORS = ["#4da6ff", "#00e6b8", "#ffd166", "#ff6b6b"];

function RegionMap({ data = [] }) {
    return (
        <div className="chart-card">
            <h3>Region-wise Sales Distribution</h3>

            <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        outerRadius={110}
                        dataKey="value"
                        label
                    >
                        {regionData.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </Pie>

                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

export default RegionMap;