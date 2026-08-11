import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

import { topProducts } from "../data/salesData";

function ProductChart({ data = [] }) {
    return (
        <div className="chart-card">
            <h3>Top Products by Sales</h3>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f3b5c" />

                    <XAxis dataKey="name" stroke="#fff" />

                    <YAxis stroke="#fff" />

                    <Tooltip />

                    <Bar dataKey="sales" fill="#4da6ff" radius={[8, 8, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default ProductChart;