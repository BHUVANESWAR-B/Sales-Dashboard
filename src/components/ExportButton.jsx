function ExportButton({ data = [] }) {
    const handleExport = () => {
        if (!data.length) return;

        const headers = Object.keys(data[0]).join(",");

        const rows = data.map((item) =>
            Object.values(item).join(",")
        );

        const csvContent = [headers, ...rows].join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "sales-report.csv";
        link.click();
    };

    return (
        <button
            className="export-btn"
            onClick={handleExport}
        >
            ⬇ Export CSV
        </button>
    );
}

export default ExportButton;