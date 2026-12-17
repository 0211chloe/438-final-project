import { Link } from "react-router-dom"
import ArtistCard from "./ArtistCard"

function FavoritesPage({ user, favorites, onUnfavorite }) {
    if (!user) {
        return <p>Please <Link to="/login">log in</Link> to see your favorites.</p>
    }

    if (favorites.length === 0) {
        return <p>No favorite artists yet. Back to <Link to="/">search</Link>.</p>
    }

    const groups = {}
    favorites.forEach((f) => {
        if (!groups[f.source]) groups[f.source] = []
        groups[f.source].push(f)
    })

    return (
        <div>
            <h1>Favorites</h1>
            {Object.keys(groups).map((source) => (
                <section key={source}>
                    <h2>From {source}</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem", maxWidth: "900px", margin: "0 auto" }}>
                        {groups[source].map((fav) => (
                            <ArtistCard
                                key={fav.id}
                                artist={fav}
                                favorite={fav}
                                onUnfavorite={onUnfavorite}
                            />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    )
}

export default FavoritesPage