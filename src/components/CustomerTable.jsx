function CustomerTable({ data = [] }) {
    return (
        <div className="chart-card">
            <h3>Customer Table</h3>

            <table className="customer-table">
                <thead>
                    <tr>
                        <th>Customer</th>
                        <th>Orders</th>
                        <th>Revenue</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((customer, index) => (
                        <tr key={index}>
                            <td>{customer.name}</td>
                            <td>{customer.orders}</td>
                            <td>{customer.revenue}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default CustomerTable;