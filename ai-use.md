I used AI.

**Transcript 1**
SENT: what i have done so far is create a project in github and then i cloned the repository to vs code. i then made a file for the sampledata and next i was going to write artist card

RECEIVED: Cloning the repo only gave you an empty folder, so the Vite setup hasn't happened yet. Without it, there's no `src/` folder, no `package.json`, and nothing to run your components.

**Steps, in the VS Code terminal (Terminal > New Terminal)**

1. **Check Node is installed.** Run `node -v`. If you get a version number (18 or higher), you're fine. If not, install it from nodejs.org first.

2. **Create the Vite project inside your cloned folder:**
   ```
   npm create vite@latest . -- --template react
   ```
   The `.` means "use this folder" rather than making a new one. Since your repo isn't empty (it has a README, maybe a `.gitignore`), Vite will ask what to do. Choose the option to ignore existing files and continue. If it asks about extra options like "rolldown" or "install and start now," pick the defaults and say no to starting.

3. **Install the packages:**
   ```
   npm install
   npm install react-bootstrap bootstrap
   ```

4. **Move `sampleData.js` into `src/`.** Wherever you created it, it needs to sit next to `App.jsx` and `main.jsx`.

5. **Add the Bootstrap import to `src/main.jsx`:**
   ```jsx
   import "bootstrap/dist/css/bootstrap.min.css";
   ```

6. **Start the dev server:**
   ```
   npm run dev
   ```
   Open the `localhost` address it prints. You should see Vite's demo page. That means setup worked.

**Check your `.gitignore` before you commit**
Open it and make sure `node_modules` and `.env` are listed. Vite's template includes `node_modules`, but if GitHub's version of the file stayed in place, you may need to add them yourself. This matters because `node_modules` is huge, and `.env` will hold your API keys. If a key gets committed to a public repo, treat it as leaked and regenerate it.

After step 6, your folder should match the hierarchy I gave you, with `src/` holding `main.jsx`, `App.jsx`, and `sampleData.js`. If any step gives an error, paste it here and I'll help you sort it out.

**Quick cleanup before you start**
Delete import "./index.css"; from main.jsx and empty App.css, so Vite's default styles don't fight with Bootstrap.
Delete the demo content in App.jsx.

- AI output: Helping set up and also to clean up some of the demo content
    - What I changed: I updated the code after I finished setting up to match
    - How I tested it: I opened local host

```

** Transcript 2 **
SENT: (uploaded sample.js) write something so i can render this in app.jsx to see what it looks like
export default function ArtistCard({ artist }) {
  return (
    <div>
      <img src={`https://img.youtube.com/vi/${artist.yID}/hqdefault.jpg`} alt={artist.name} />
      <p>{artist.name}</p>
    </div>
  );
}

RECEIVED: Replace the demo content in `src/App.jsx` with this temporary test version:

```jsx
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
```

Then run `npm run dev` if it isn't already running, and open the `localhost` address.

If it doesn't work:
- **Blank page:** open the browser console (right-click, Inspect, Console) and read the error. It's usually a wrong import path or a typo.
- **"does not provide an export named" error:** the import has to be `{ sample }` with braces, and `ArtistCard` has to be `export default`.
- **Broken image icon:** check that the `src` line uses backticks and `${artist.yID}`, not regular quotes.

- AI output: Getting the artistcard so I can see what it looks like
    - What I changed: Nothing as this was used to test what I had so far
    - How I tested it: I opened local host and I replaced the artists[0] value to see if it would match what I had in my sample data

```

**Transcript 3**
SENT: (uploaded files for NavBar, SearchForm, ArtistCard, ResultsPage, sample) this is what i have so far but now i need to extend searchform and app so that all the components work together to give artist recommendations based on the sample data

RECEIVED: Finish `SearchForm` by adding the artist count, the submit button, and a prop that tells `App` the form was submitted. After that, `App` gets its `page` state and connects everything.

```jsx
import { useState } from "react";

// PROP: onSearch (function) - called when the form is submitted
export default function SearchForm({ onSearch }) {
  const [titles, setTitles] = useState([""]);
  const [count, setCount] = useState(10);

  const updateTitle = (i, value) => {
    setTitles(titles.map((t, index) => (index === i ? value : t)));
  };

  const addTitle = () => {
    if (titles.length < 5) setTitles([...titles, ""]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>What are you watching or reading?</label>
      {titles.map((title, i) => (
        <div key={i}>
          <input value={title} onChange={(e) => updateTitle(i, e.target.value)} />
        </div>
      ))}
      <button type="button" onClick={addTitle}>+ Add another title</button>

      <div>
        <label>How many artists?</label>
        <input
          type="number"
          min="5"
          max="20"
          value={count}
          onChange={(e) => setCount(e.target.value)}
        />
      </div>

      <button type="submit">Find artists</button>
    </form>
  );
}
```

**What's new**

```jsx
export default function SearchForm({ onSearch }) {
```
The component now receives a prop, `onSearch`, which is a function from `App`. It's the same idea as `goHome` in `NavBar`. If you want a name that matches `goHome`, you could call it `goSearch`. Just change it in all three places, as before.

```jsx
const [count, setCount] = useState(10);
```
A second piece of state for how many artists the user wants, starting at 10. A component can have as many `useState` calls as it needs.

```jsx
<input type="number" min="5" max="20" value={count} onChange={(e) => setCount(e.target.value)} />
```
Same controlled-input pattern as the title boxes. `type="number"` gives a number field with up and down arrows, and `min` and `max` limit what the arrows allow. One quirk is that `e.target.value` is always text, even in a number input, so `count` becomes a string like `"10"`. That's fine for now. In week 3, when you send it to the API, you'll convert it with `Number(count)`.

```jsx
<form onSubmit={handleSubmit}>
```
`onSubmit` runs when the form is submitted, either by clicking the submit button or pressing Enter in an input.

```jsx
const handleSubmit = (e) => {
  e.preventDefault();
  onSearch();
};
```
- `e.preventDefault()` stops the browser's default behavior, which is to reload the page. Without it, your app would restart every time you click the button.
- `onSearch()` calls the function from `App`. This time you do use parentheses, because you're calling it yourself inside `handleSubmit`. Earlier, `onClick={onHome}` had none because React was the one calling it.
- It doesn't pass the titles or count yet, so the results will always show the sample data. Week 3 changes that to `onSearch(titles, count)`.

```jsx
<button type="submit">Find artists</button>
```
`type="submit"` is what triggers the form's `onSubmit`.

**Final `App.jsx`**

```jsx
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
      {page === "search" && <SearchForm onSearch={() => setPage("results")} />}
      {page === "results" && <ResultsPage titles={titles} artists={artists} />}
    </div>
  );
}
```

**What's new**

```jsx
const [page, setPage] = useState("search");
```
State that holds which screen is showing, starting on `"search"`.

```jsx
{page === "search" && <SearchForm ... />}
```
This is a conditional render. `&&` means "if the left side is true, show the right side." When `page` is `"search"`, the form appears. When it's anything else, React renders nothing for that line. The next line does the same for the results page, so only one screen shows at a time.

```jsx
<NavBar goHome={() => setPage("search")} />
<SearchForm onSearch={() => setPage("results")} />
```
Here are the function props. Each one is a small function that changes the `page` state. `NavBar` and `SearchForm` call them, and `App` re-renders with the new screen.

**Test it**
1. The page should open on the search form.
2. Type some titles, use the "+" button, change the count, and click "Find artists." You should see the results grid.
3. Click "Artist Finder" in the navbar. You should be back on the form.

If something breaks, send me the error or what you see on screen, and I'll help you find it.

- AI output: Updated searchform and app to have the components work together to work
    - What I changed: Changed the minimum number of artists you want as well as the formatting for the search form. I will probably update this more later on as it is just a base for my later stages.
    - How I tested it: I opened the page and tested typing in the shows/movies/books and clicked the find artists button to see the results. I also resized the page to see if it moves.