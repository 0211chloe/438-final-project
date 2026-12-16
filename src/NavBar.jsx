function NavBar({ user, goHome, goLogin, onLogout, goFavorites }) {
    return (
        <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 1rem" }}>
            <h2 onClick={goHome} style={{ cursor: "pointer" }}>Artist Rec</h2>
            {user ? (
                <div>
                    <span>{user.email} </span>
                    <button onClick={onLogout} style={{ borderRadius: "5px" }}>Log out</button>
                    {user && <button onClick={goFavorites} style={{ borderRadius: "5px" }}>Favorites</button>}
                </div>
            ) : (
                <button onClick={goLogin} style={{ borderRadius: "5px" }}>Log in</button>
            )}
        </nav>
    )
}

export default NavBar
