import ArtistCard from "./ArtistCard"

function ResultsPage({ titles, artists, favorites = [], onFavorite, onUnfavorite }) {
  const source = titles.join(", ")

  return (
    <div>
      <h1>Artist recommendations for...{source}</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem", maxWidth: "900px", margin: "0 auto" }}>
        {artists.map((artist) => (
          <ArtistCard
            key={artist.name}
            artist={artist}
            favorite={favorites.find((f) => f.name === artist.name && f.source === source)}
            onFavorite={onFavorite}
            onUnfavorite={onUnfavorite}
          />
        ))}
      </div>
    </div>
  )
}

export default ResultsPage