
const machines = [
    {
        id: 1,
        code: "CNC-001",
        name: "CNC Milling Machine",
        department: "Production",
        status: "Operational"
    },
    {
        id: 2,
        code: "DRL-002",
        name: "Drilling Machine",
        department: "Workshop",
        status: "Warning"
    },
    {
        id: 3,
        code: "MIL-003",
        name: "Milling Machine",
        department: "Production",
        status: "Critical"
    }
];

function Machines() {
    return (
        <div className="machines-page">
            <div className="page-heading">
                <div>
                    <h2>Machines</h2>
                    <p>Manage and monitor your equipment.</p>
                </div>

                <button className="primary-button">
                    + Add Machine
                </button>
            </div>

            <div className="table-container">
                <table className="machine-table">
                    <thead>
                        <tr>
                            <th>Machine Code</th>
                            <th>Machine Name</th>
                            <th>Department</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {machines.map((machine) => (
                            <tr key={machine.id}>
                                <td>{machine.code}</td>
                                <td>{machine.name}</td>
                                <td>{machine.department}</td>
                                <td>{machine.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Machines;
