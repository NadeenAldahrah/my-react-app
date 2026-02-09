function Sidebar({ activePage, onPageChange, onLogout }) {
    const navItems = [
        { id: "dashboard", label: "Dashboard" },
        { id: "employees", label: "Employees" },
        { id: "courses", label: "Courses" }, 
        { id: "departments", label: "Departments" }, 
    ];

    return (
        <aside className="sidebar">
            <h2>HR Admin</h2>
            <div className="d">
                <nav className="w">
                    <ul className="nav-list">
                        {navItems.map((item) => (
                            <li
                                key={item.id}
                                className={activePage === item.id ? "nav-item active" : "nav-title"}
                                onClick={() => onPageChange(item.id)}
                            >
                                {item.label}
                            </li>
                        ))}
                        <li className="nav-item logout" onClick={onLogout}>Logout</li>
                    </ul>
                </nav>
            </div>
        </aside>
    )
}

export default Sidebar;
