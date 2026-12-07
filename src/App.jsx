import ArtistCard from "./ArtistCard";
import { sample } from "./sample";

export default function App() {
  const artists = sample.similar.results;

  return (
    <div>
      <ArtistCard artist={artists[0]} />
    </div>
  );
}