import ArtistCard from "./ArtistCard";

export default function ResultsPage({titles, artists}) {
    return(
        <div>
            <h1>Artist recommendations for {titles.join(", ")}...</h1>
            <div style={{ display:"grid",gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem"}}>
                {artists.map((artist) => (
                    <ArtistCard key={artist.name} artist={artist} />
                ))}
            </div>
        </div>
    );
}