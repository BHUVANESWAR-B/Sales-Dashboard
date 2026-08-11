import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

import salesData from "../data/salesData";

function SalesChart({ data }) {
    return (
        <div className="chart-card">
            <h3>Monthly Sales Trend</h3>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f3b5c" />

                    <XAxis dataKey="month" stroke="#ffffff" />

                    <YAxis stroke="#ffffff" />

                    <Tooltip />

                    <Line
                        type="monotone"
                        dataKey="sales"
                        stroke="#4da6ff"
                        strokeWidth={3}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

export default SalesChart;