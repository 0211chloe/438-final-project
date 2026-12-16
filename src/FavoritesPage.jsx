import ArtistCard from "./ArtistCard"

function FavoritesPage({ user, favorites, onUnfavorite, goLogin }) {
  if (!user) {
    return <p>Please <button type="button" className="link-button" onClick={goLogin}>log in</button> to see your favorites.</p>
  }

  if (favorites.length === 0) {
    return <p>No favorite artists yet. Search for a title and tap Favorite.</p>
  }

  const groups = {}
  favorites.forEach((f) => {
    if (!groups[f.source]) groups[f.source] = []
    groups[f.source].push(f)
  })

  return (
    <div>
      <h1>Your favorite artists</h1>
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