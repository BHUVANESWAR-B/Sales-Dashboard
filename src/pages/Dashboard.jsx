import React, { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import KPIcard from "../components/KPIcard";
import SalesChart from "../components/SalesChart";
import ProfitChart from "../components/ProfitChart";
import ProductChart from "../components/ProductChart";
import RegionMap from "../components/RegionMap";
import CustomerTable from "../components/CustomerTable";
import Filters from "../components/Filters";
import ExportButton from "../components/ExportButton";

import "../styles/dashboard.css";

import {
    salesByRegion,
    monthlySalesByRegion,
    monthlyProfitByRegion,
    productsByRegion,
    regionDistributionByFilter,
    customersByRegion,
} from "../data/salesData";

function Dashboard() {
    const [selectedYear, setSelectedYear] = useState("2024");
    const [selectedRegion, setSelectedRegion] = useState("All Regions");
    const [selectedCategory, setSelectedCategory] = useState("All Categories");
    const [activeTab, setActiveTab] = useState("Overview");

    const dashboardStats = salesByRegion[selectedRegion];

    const monthlySalesData =
        monthlySalesByRegion[selectedRegion] || [];

    const monthlyProfitData =
        monthlyProfitByRegion[selectedRegion] || [];

    const productSalesData =
        productsByRegion[selectedRegion] || [];

    const regionDistributionData =
        regionDistributionByFilter[selectedRegion] || [];

    const customerData =
        customersByRegion[selectedRegion] || [];

    return (
        <div className="dashboard-container">
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />

            <div className="main-content">
                <Navbar />

                <div className="dashboard-body">
                    <h1>Sales Performance Dashboard</h1>

                    <p>
                        Overview of Sales, Profit and Customer Trends
                    </p>

                    {/* Filters + Export Button */}
                    <div className="top-controls">
                        <Filters
                            selectedYear={selectedYear}
                            setSelectedYear={setSelectedYear}
                            selectedRegion={selectedRegion}
                            setSelectedRegion={setSelectedRegion}
                            selectedCategory={selectedCategory}
                            setSelectedCategory={setSelectedCategory}
                        />

                    </div>

                    <p className="filter-preview">
                        Year: {selectedYear} | Region: {selectedRegion} |
                        Category: {selectedCategory}
                    </p>

                    {/* Overview */}
                    {activeTab === "Overview" && (
                        <>
                            <div className="kpi-container">
                                <KPIcard
                                    title="Total Sales"
                                    value={dashboardStats.totalSales}
                                />
                                <KPIcard
                                    title="Total Profit"
                                    value={dashboardStats.totalProfit}
                                />
                                <KPIcard
                                    title="Total Orders"
                                    value={dashboardStats.totalOrders}
                                />
                                <KPIcard
                                    title="Profit Margin"
                                    value={dashboardStats.profitMargin}
                                />
                            </div>

                            <div className="charts-grid">
                                <SalesChart data={monthlySalesData} />
                                <ProfitChart data={monthlyProfitData} />
                            </div>

                            <ProductChart data={productSalesData} />

                            <div className="bottom-grid">
                                <RegionMap data={regionDistributionData} />
                                <CustomerTable data={customerData} />
                            </div>
                        </>
                    )}

                    {/* Products Tab */}
                    {activeTab === "Products" && (
                        <div className="chart-card">
                            <h2>Products Overview</h2>
                            <ProductChart data={productSalesData} />
                        </div>
                    )}

                    {/* Customers Tab */}
                    {activeTab === "Customers" && (
                        <div className="chart-card">
                            <h2>Customers Overview</h2>
                            <CustomerTable data={customerData} />
                        </div>
                    )}

                    {/* Regions Tab */}
                    {activeTab === "Regions" && (
                        <div className="chart-card">
                            <h2>Regional Distribution</h2>
                            <RegionMap data={regionDistributionData} />
                        </div>
                    )}

                    {/* Reports Tab */}
                    {activeTab === "Reports" && (
                        <div className="reports-card">
                            <h2>Reports Overview</h2>

                            <div className="reports-summary">
                                <div className="report-box">
                                    <h3>Total Sales</h3>
                                    <p>{dashboardStats.totalSales}</p>
                                </div>

                                <div className="report-box">
                                    <h3>Total Profit</h3>
                                    <p>{dashboardStats.totalProfit}</p>
                                </div>

                                <div className="report-box">
                                    <h3>Total Orders</h3>
                                    <p>{dashboardStats.totalOrders}</p>
                                </div>
                            </div>

                            <div style={{ marginTop: "20px" }}>
                                <ExportButton data={monthlySalesData} />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;