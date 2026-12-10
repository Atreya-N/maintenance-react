function Header() {
    return (
        <header className = "header">
            <div className = "header-title">
                <h1>Dashboard</h1>
                <p>Welcome to your maintenance overview</p>
            </div>

            <div className = "header-user">
                <div className="user-avatar">A</div>
                <div>
                    <strong>Administrator</strong>
                    <small>System Admin</small>
                </div>
            </div>
        </header>
    );
}

export default Header;