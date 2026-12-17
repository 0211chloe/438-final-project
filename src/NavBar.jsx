import { Link } from "react-router-dom"

function NavBar({ user, onLogout }) {
    return (
        <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 1rem" }}>
            <h2>
                <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>ArtistRec</Link>
            </h2>
            {user ? (
                <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <Link to="/favorites">Favorites</Link>
                    <span>{user.email}</span>
                    <button onClick={onLogout} style={{ borderRadius: "5px" }}>Log out</button>
                </div>
            ) : (
                <Link to="/login">Log in</Link>
            )}
        </nav>
    )
}

export default NavBar