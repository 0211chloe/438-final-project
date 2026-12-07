import ResultsPage from "./ResultsPage";
import { sample } from "./sample";

export default function App() {
  const artists = sample.similar.results;
  const titles = sample.similar.info.map((t) => t.name);

  return (
    <div>
      <ResultsPage titles={titles} artists={artists} />
    </div>
  );
}