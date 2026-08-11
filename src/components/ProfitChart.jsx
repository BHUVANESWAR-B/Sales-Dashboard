import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

import salesData from "../data/salesData";

function ProfitChart({ data = [] }) {
    return (
        <div className="chart-card">
            <h3>Monthly Profit Trend</h3>

            <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f3b5c" />

                    <XAxis
                        dataKey="month"
                        stroke="#fff"
                        interval={0}
                        tick={{ fontSize: 12 }}
                    />

                    <YAxis stroke="#fff" />

                    <Tooltip />

                    <Area
                        type="monotone"
                        dataKey="profit"
                        stroke="#00e6b8"
                        fill="#00e6b8"
                        fillOpacity={0.25}
                        strokeWidth={3}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

export default ProfitChart;