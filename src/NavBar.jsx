function NavBar({ user, goHome, goLogin, onLogout }) {
    return (
        <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 1rem" }}>
            <h2 onClick={goHome} style={{ cursor: "pointer" }}>Artist Finder</h2>
            {user ? (
                <div>
                    <span>{user.email} </span>
                    <button onClick={onLogout} style={{ borderRadius: "5px" }}>Log out</button>
                </div>
            ) : (
                <button onClick={goLogin} style={{ borderRadius: "5px" }}>Log in</button>
            )}
        </nav>
    )
}

export default NavBar