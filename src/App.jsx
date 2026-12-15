// import { useState } from "react";
// import NavBar from "./NavBar";
// import SearchForm from "./SearchForm";
// import ResultsPage from "./ResultsPage";
// import { sample } from "./sample";
// import { getArtists } from "./tastedive";

// getArtists([{ name: "lady bird", type: "movie" }], 5)
//   .then((r) => console.log("worked:", r))
//   .catch((e) => console.error("failed:", e));


// export default function App() {
//   const [page, setPage] = useState("search");

//   const artists = sample.similar.results;
//   const titles = sample.similar.info.map((t) => t.name);

//   return (
//   <div>
//     <NavBar goHome={() => setPage("search")} />

//     <div style={{ textAlign: "center" }}>
//       {page === "search" && <SearchForm onSearch={() => setPage("results")} />}
//       {page === "results" && <ResultsPage titles={titles} artists={artists} />}
//     </div>
//   </div>
// );
// }

import { useState } from "react";
import NavBar from "./NavBar";
import SearchForm from "./SearchForm";
import ResultsPage from "./ResultsPage";
import { getArtists } from "./tastedive";

export default function App() {
  const [page, setPage] = useState("search");
  const [artists, setArtists] = useState([]);
  const [titles, setTitles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSearch(searchTitles, count) {
    setLoading(true);
    setError("");
    getArtists(searchTitles, Number(count))
      .then((results) => {
        if (results.length === 0) {
          setError("No results found. Check the spelling or try a different type.");
        } else {
          setArtists(results);
          setTitles(searchTitles.filter((t) => t.name.trim() !== "").map((t) => t.name.trim()));
          setPage("results");
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  return (
    <div>
      <NavBar goHome={() => setPage("search")} />

      <div style={{ textAlign: "center" }}>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {page === "search" && <SearchForm onSearch={handleSearch} />}
        {page === "results" && <ResultsPage titles={titles} artists={artists} />}
      </div>
    </div>
  );
}