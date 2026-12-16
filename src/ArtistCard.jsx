function ArtistCard({ artist, favorite, onFavorite, onUnfavorite }) {
  return (
    <div>
      <a href={artist.yUrl} target="_blank" rel="noreferrer">
        <img
          src={`https://img.youtube.com/vi/${artist.yID}/hqdefault.jpg`} alt={artist.name} width="200"
        />
      </a>
      <p>{artist.name}</p>
      {favorite ? (
        <button onClick={() => onUnfavorite(favorite)} style={{ borderRadius: "5px" }}>♥ Favorited</button>
      ) : (
        <button onClick={() => onFavorite(artist)} style={{ borderRadius: "5px" }}>♡ Favorite</button>
      )}
    </div>
  )
}

export default ArtistCard