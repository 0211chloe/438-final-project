import { useState } from "react";

export default function SearchForm({ onSearch }) {
  const [titles, setTitles] = useState([{ name: "", type: "movie" }]);
  const [count, setCount] = useState(10);

  const updateTitle = (i, field, value) => {
    setTitles(titles.map((t, index) => (index === i ? { ...t, [field]: value } : t)));
  };

  const addTitle = () => {
    if (titles.length < 5) setTitles([...titles, { name: "", type: "movie" }]);
  };

  const removeTitle = (i) => {
    setTitles(titles.filter((_, index) => index !== i));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(titles, count);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
      <label>What are you watching or reading?</label>
      {titles.map((title, i) => (
        <div key={i}>
          <select value={title.type} onChange={(e) => updateTitle(i, "type", e.target.value)}>
            <option value="movie">Movie</option>
            <option value="show">Show</option>
            <option value="book">Book</option>
          </select>
          <input value={title.name} onChange={(e) => updateTitle(i, "name", e.target.value)} />
          {titles.length > 1 && (
            <button type="button" onClick={() => removeTitle(i)} style={{ borderRadius: "5px" }}>✕</button>
          )}
        </div>
      ))}
      <button type="button" onClick={addTitle} style={{ borderRadius: "5px" }}>+ Add</button>

      <div>
        <label>How many artists?</label>
        <input
          type="number"
          min="1"
          max="20"
          value={count}
          onChange={(e) => setCount(e.target.value)}
        />
      </div>

      <button type="submit" style={{ borderRadius: "5px" }}>Find artists</button>
    </form>
  );
}