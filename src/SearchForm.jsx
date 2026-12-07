import { useState } from "react";

export default function SearchForm() {
    const [title, setTitle] = useState("");

    return (
        <form>
            <label>What are you watching/reading?</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
            <p>You typed: {title}</p>  {/* delete later */}
        </form>
    );
}