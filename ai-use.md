I used AI.

Transcript 1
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