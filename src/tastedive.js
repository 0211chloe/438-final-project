const KEY = import.meta.env.VITE_TASTEDIVE_KEY

export function getArtists(titles, count) {
    const query = titles
        .filter((t) => t.name.trim() !== "")
        .map((t) => encodeURIComponent(t.type + ":" + t.name.trim()))
        .join(",")

    const url =
        "/tastedive/api/similar?q=" + query +
        "&type=music&info=1&slimit=1&limit=" + count +
        "&k="

    return fetch(url)
        .then((res) => {
            if (!res.ok) {
                return res.text().then((body) => {
                    throw new Error("TasteDive " + res.status + ": " + body.slice(0, 200))
                })
            }
            return res.json()
        })
        .then((data) => {
            if (data.error) throw new Error(data.error)
            return data.similar.results
        })
}