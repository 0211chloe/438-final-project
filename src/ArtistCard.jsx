export default function ArtistCard({ artist }) {
  return (
    <div>
      <img src={`https://img.youtube.com/vi/${artist.yID}/hqdefault.jpg`} alt={artist.name} />
      <p>{artist.name}</p>
    </div>
  );
}