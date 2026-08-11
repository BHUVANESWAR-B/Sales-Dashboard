const salesData = [
    { month: "Jan", sales: 12000, profit: 3000 },
    { month: "Feb", sales: 19000, profit: 5000 },
    { month: "Mar", sales: 15000, profit: 4000 },
    { month: "Apr", sales: 22000, profit: 7000 },
    { month: "May", sales: 28000, profit: 9000 },
    { month: "Jun", sales: 25000, profit: 8000 },
    { month: "Jul", sales: 12000, profit: 2500 },
    { month: "Aug", sales: 19000, profit: 4500 },
    { month: "Sep", sales: 15000, profit: 4000 },
    { month: "Oct", sales: 22000, profit: 6500 },
    { month: "Nov", sales: 28000, profit: 9500 },
    { month: "Dec", sales: 25000, profit: 8500 },
];
export const topProducts = [
    { name: "Laptop", sales: 42000 },
    { name: "Phone", sales: 36000 },
    { name: "Tablet", sales: 28000 },
    { name: "Headphones", sales: 22000 },
    { name: "Mouse", sales: 16000 },
];
export const regionData = [
    { name: "North", value: 35 },
    { name: "South", value: 25 },
    { name: "West", value: 22 },
    { name: "East", value: 18 },
];
export const topCustomers = [
    {
        name: "John Smith",
        orders: 24,
        revenue: 42000,
    },
    {
        name: "Emma Wilson",
        orders: 18,
        revenue: 36500,
    },
    {
        name: "Michael Lee",
        orders: 15,
        revenue: 31800,
    },
    {
        name: "Sophia Davis",
        orders: 12,
        revenue: 27400,
    },
    {
        name: "David Miller",
        orders: 10,
        revenue: 22800,
    },
];
export const salesByRegion = {
    "All Regions": {
        totalSales: "$2.29M",
        totalProfit: "$286K",
        totalOrders: "5,009",
        profitMargin: "12.5%",
    },

    North: {
        totalSales: "$620K",
        totalProfit: "$74K",
        totalOrders: "1,340",
        profitMargin: "11.9%",
    },

    South: {
        totalSales: "$540K",
        totalProfit: "$68K",
        totalOrders: "1,120",
        profitMargin: "12.6%",
    },

    East: {
        totalSales: "$480K",
        totalProfit: "$57K",
        totalOrders: "980",
        profitMargin: "11.8%",
    },

    West: {
        totalSales: "$650K",
        totalProfit: "$87K",
        totalOrders: "1,569",
        profitMargin: "13.4%",
    },
};
export const monthlySalesByRegion = {
    "All Regions": [
        { month: "Jan", sales: 12000 },
        { month: "Feb", sales: 19000 },
        { month: "Mar", sales: 15000 },
        { month: "Apr", sales: 22000 },
        { month: "May", sales: 28000 },
        { month: "Jun", sales: 25000 },
        { month: "Jul", sales: 12000 },
        { month: "Aug", sales: 19000 },
        { month: "Sep", sales: 15000 },
        { month: "Oct", sales: 22000 },
        { month: "Nov", sales: 28000 },
        { month: "Dec", sales: 25000 },
    ],

    North: [
        { month: "Jan", sales: 8000 },
        { month: "Feb", sales: 12000 },
        { month: "Mar", sales: 9000 },
        { month: "Apr", sales: 15000 },
        { month: "May", sales: 18000 },
        { month: "Jun", sales: 16000 },
        { month: "Jul", sales: 11000 },
        { month: "Aug", sales: 13000 },
        { month: "Sep", sales: 10000 },
        { month: "Oct", sales: 17000 },
        { month: "Nov", sales: 19000 },
        { month: "Dec", sales: 16000 },
    ],

    South: [
        { month: "Jan", sales: 6000 },
        { month: "Feb", sales: 9000 },
        { month: "Mar", sales: 7000 },
        { month: "Apr", sales: 12000 },
        { month: "May", sales: 14000 },
        { month: "Jun", sales: 13000 },
        { month: "Jul", sales: 8000 },
        { month: "Aug", sales: 11000 },
        { month: "Sep", sales: 9000 },
        { month: "Oct", sales: 12000 },
        { month: "Nov", sales: 15000 },
        { month: "Dec", sales: 13000 },
    ],

    East: [
        { month: "Jan", sales: 5000 },
        { month: "Feb", sales: 7000 },
        { month: "Mar", sales: 6000 },
        { month: "Apr", sales: 9000 },
        { month: "May", sales: 11000 },
        { month: "Jun", sales: 10000 },
        { month: "Jul", sales: 6500 },
        { month: "Aug", sales: 8500 },
        { month: "Sep", sales: 7000 },
        { month: "Oct", sales: 9500 },
        { month: "Nov", sales: 12000 },
        { month: "Dec", sales: 10000 },
    ],

    West: [
        { month: "Jan", sales: 9000 },
        { month: "Feb", sales: 14000 },
        { month: "Mar", sales: 12000 },
        { month: "Apr", sales: 17000 },
        { month: "May", sales: 20000 },
        { month: "Jun", sales: 18000 },
        { month: "Jul", sales: 13000 },
        { month: "Aug", sales: 16000 },
        { month: "Sep", sales: 14000 },
        { month: "Oct", sales: 19000 },
        { month: "Nov", sales: 22000 },
        { month: "Dec", sales: 18000 },
    ],
};
export const monthlyProfitByRegion = {
    "All Regions": [
        { month: "Jan", profit: 3000 },
        { month: "Feb", profit: 5000 },
        { month: "Mar", profit: 4000 },
        { month: "Apr", profit: 6800 },
        { month: "May", profit: 9000 },
        { month: "Jun", profit: 8000 },
        { month: "Jul", profit: 2500 },
        { month: "Aug", profit: 4500 },
        { month: "Sep", profit: 4000 },
        { month: "Oct", profit: 6700 },
        { month: "Nov", profit: 9500 },
        { month: "Dec", profit: 8500 },
    ],

    North: [
        { month: "Jan", profit: 1200 },
        { month: "Feb", profit: 2200 },
        { month: "Mar", profit: 1800 },
        { month: "Apr", profit: 3000 },
        { month: "May", profit: 3800 },
        { month: "Jun", profit: 3500 },
        { month: "Jul", profit: 1500 },
        { month: "Aug", profit: 2500 },
        { month: "Sep", profit: 2100 },
        { month: "Oct", profit: 3200 },
        { month: "Nov", profit: 4200 },
        { month: "Dec", profit: 3600 },
    ],

    South: [
        { month: "Jan", profit: 1000 },
        { month: "Feb", profit: 1800 },
        { month: "Mar", profit: 1400 },
        { month: "Apr", profit: 2500 },
        { month: "May", profit: 3200 },
        { month: "Jun", profit: 2900 },
        { month: "Jul", profit: 1200 },
        { month: "Aug", profit: 2000 },
        { month: "Sep", profit: 1800 },
        { month: "Oct", profit: 2800 },
        { month: "Nov", profit: 3600 },
        { month: "Dec", profit: 3000 },
    ],

    East: [
        { month: "Jan", profit: 900 },
        { month: "Feb", profit: 1500 },
        { month: "Mar", profit: 1200 },
        { month: "Apr", profit: 2100 },
        { month: "May", profit: 2700 },
        { month: "Jun", profit: 2400 },
        { month: "Jul", profit: 1000 },
        { month: "Aug", profit: 1700 },
        { month: "Sep", profit: 1400 },
        { month: "Oct", profit: 2300 },
        { month: "Nov", profit: 3000 },
        { month: "Dec", profit: 2600 },
    ],

    West: [
        { month: "Jan", profit: 1500 },
        { month: "Feb", profit: 2500 },
        { month: "Mar", profit: 2000 },
        { month: "Apr", profit: 3400 },
        { month: "May", profit: 4300 },
        { month: "Jun", profit: 3900 },
        { month: "Jul", profit: 1700 },
        { month: "Aug", profit: 2800 },
        { month: "Sep", profit: 2400 },
        { month: "Oct", profit: 3600 },
        { month: "Nov", profit: 4700 },
        { month: "Dec", profit: 4100 },
    ],
};
export const productsByRegion = {
    "All Regions": [
        { name: "Laptop", sales: 42000 },
        { name: "Phone", sales: 36000 },
        { name: "Tablet", sales: 28000 },
        { name: "Headphones", sales: 22000 },
        { name: "Mouse", sales: 16000 },
    ],

    North: [
        { name: "Laptop", sales: 18000 },
        { name: "Phone", sales: 15000 },
        { name: "Tablet", sales: 11000 },
        { name: "Headphones", sales: 9000 },
        { name: "Mouse", sales: 7000 },
    ],

    South: [
        { name: "Laptop", sales: 14000 },
        { name: "Phone", sales: 13000 },
        { name: "Tablet", sales: 10000 },
        { name: "Headphones", sales: 8500 },
        { name: "Mouse", sales: 6500 },
    ],

    East: [
        { name: "Laptop", sales: 12000 },
        { name: "Phone", sales: 10000 },
        { name: "Tablet", sales: 8000 },
        { name: "Headphones", sales: 7000 },
        { name: "Mouse", sales: 5000 },
    ],

    West: [
        { name: "Laptop", sales: 20000 },
        { name: "Phone", sales: 17000 },
        { name: "Tablet", sales: 13000 },
        { name: "Headphones", sales: 11000 },
        { name: "Mouse", sales: 8000 },
    ],
};
export const regionDistributionByFilter = {
    "All Regions": [
        { name: "East", value: 18 },
        { name: "North", value: 35 },
        { name: "South", value: 25 },
        { name: "West", value: 22 },
    ],

    North: [
        { name: "East", value: 10 },
        { name: "North", value: 55 },
        { name: "South", value: 15 },
        { name: "West", value: 20 },
    ],

    South: [
        { name: "East", value: 12 },
        { name: "North", value: 18 },
        { name: "South", value: 52 },
        { name: "West", value: 18 },
    ],

    East: [
        { name: "East", value: 58 },
        { name: "North", value: 14 },
        { name: "South", value: 12 },
        { name: "West", value: 16 },
    ],

    West: [
        { name: "East", value: 15 },
        { name: "North", value: 20 },
        { name: "South", value: 18 },
        { name: "West", value: 47 },
    ],
};
export const customersByRegion = {
    "All Regions": [
        { name: "John Smith", orders: 24, revenue: "₹42,000" },
        { name: "Emma Wilson", orders: 18, revenue: "₹36,500" },
        { name: "Michael Lee", orders: 15, revenue: "₹31,800" },
        { name: "Sophia Davis", orders: 12, revenue: "₹27,400" },
        { name: "David Miller", orders: 10, revenue: "₹22,800" },
    ],

    North: [
        { name: "Rahul Sharma", orders: 20, revenue: "₹39,000" },
        { name: "Amit Kumar", orders: 16, revenue: "₹31,000" },
        { name: "Priya Verma", orders: 14, revenue: "₹27,500" },
    ],

    South: [
        { name: "Arjun Reddy", orders: 22, revenue: "₹41,000" },
        { name: "Meera Nair", orders: 17, revenue: "₹33,500" },
        { name: "Kavin Raj", orders: 13, revenue: "₹25,000" },
    ],

    East: [
        { name: "Sourav Das", orders: 18, revenue: "₹34,500" },
        { name: "Neha Roy", orders: 15, revenue: "₹29,000" },
        { name: "Riya Sen", orders: 11, revenue: "₹21,000" },
    ],

    West: [
        { name: "Rohan Mehta", orders: 19, revenue: "₹36,000" },
        { name: "Anjali Shah", orders: 14, revenue: "₹28,500" },
        { name: "Vikram Patel", orders: 12, revenue: "₹23,500" },
    ],
};
export default salesData;