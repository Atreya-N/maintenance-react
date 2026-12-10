import { NavLink } from "react-router-dom";

function Sidebar() {
    const menuItems = [
        {name: "Dashboard", path: "/"},
        {name: "Machines", path: "/machines"},
        {name: "Maintenance", path: "/maintenance"},
        {name: "Work Orders", path: "/work-orders"},
        {name: "Users", path: "/users"},
        {name: "Reports", path: "/reports"},
        {name: "Settings", path: "/settings"}
    ];

    return (
        <aside className = "sidebar">
            <div className = "sidebar-brand">
                <div className = "brand-icon">M</div>
                <h2>MMS</h2>
            </div>

            <p className = "sidebar-heading">MAIN MENU</p>

            <nav className = "sidebar-nav">
                {menuItems.map((item) => (
                    <NavLink
                        key = {item.path}
                        to = {item.path}
                        end = {item.path === "/"}
                        className = {({isActive}) =>
                            isActive ? "nav-item active" : "nav-item"
                    }
                >
                    {item.name}
                </NavLink>
                ))}
            </nav>

            <div className = "sidebar-footer">
                <p>Machine Maintenance</p>
                <small>Management System</small>
            </div>
        </aside>   
    );
}

export default Sidebar;