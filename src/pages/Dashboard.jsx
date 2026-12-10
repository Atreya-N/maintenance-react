const machines = [
    {
        id: 1,
        name: "CNC Machine",
        serial: "CNC-001",
        location: "Factory Floor A",
        status: "Operational"
    },
    {
        id: 2,
        name: "Drilling Machine",
        serial: "DRL-002",
        location: "Factory Floor B",
        status: "Warning"
    },
    {
        id: 3,
        name: "Milling Machine",
        serial: "MIL-003",
        location: "Factory Floor A",
        status: "Critical"
    },
    {
        id: 4,
        name: "Lathe Machine",
        serial: "LAT-004",
        location: "Factory Floor C",
        status: "Operational"
    }
];

function Dashboard() {
    return (
        <div className = "dashboard">
            <section className = "stats-grid">
                <div className = "stat-card">
                    <p>Total Machines</p>
                    <h2>120</h2>
                    <small>Registered machines</small>
                </div>
                <div className = "stat-card">
                    <p>Operational</p>
                    <h2>108</h2>
                    <small>Running normally</small>
                </div>
                <div className = "stat-card">
                    <p>Warnings</p>
                    <h2>8</h2>
                    <small>Require attention</small>
                </div>
                <div className = "stat-card">
                    <p>Critical</p>
                    <h2>4</h2>
                    <small>Require immediate action</small>
                </div>
            </section>
            <section class Name = "machine-section">
                <div className = "section-heading">
                    <div>
                        <h2>Recent Machines</h2>
                        <p>Overview of registered equipment</p>
                    </div>
                    <button className = "primary-button">
                        + Add Machine
                    </button>
                </div>
                <div className = "table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Machine Name</th>
                                <th>Serial Number</th>
                                <th>Location</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {machines.map((machine) =>(
                                <tr key = {machine.id}>
                                    <td>{machine.name}</td>
                                    <td>{machine.serial}</td>
                                    <td>{machine.location}</td>
                                    <td>
                                        <span className = {`status ${machine.status.toLowerCase()}`}>
                                            {machine.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default Dashboard;