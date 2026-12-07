// import { useState } from "react";
// import NavBar from "./NavBar";
// import SearchForm from "./SearchForm";
// import ResultsPage from "./ResultsPage";
// import { sample } from "./sample";
import { useState } from "react";
import NavBar from "./NavBar";
import SearchForm from "./SearchForm";
import ResultsPage from "./ResultsPage";
import { sample } from "./sample";

export default function App() {
  const [page, setPage] = useState("search");

  const artists = sample.similar.results;
  const titles = sample.similar.info.map((t) => t.name);

  return (
  <div>
    <NavBar goHome={() => setPage("search")} />

    <div style={{ textAlign: "center" }}>
      {page === "search" && <SearchForm onSearch={() => setPage("results")} />}
      {page === "results" && <ResultsPage titles={titles} artists={artists} />}
    </div>
  </div>
);
}