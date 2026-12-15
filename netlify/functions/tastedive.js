const UA =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

export default async (req) => {
    const params = new URL(req.url).searchParams;
    const q = params.get("q");
    const limit = Number(params.get("limit")) || 10;

    if (!q) {
        return Response.json({ error: "Missing q" }, { status: 400 });
    }

    const query = q
        .split(",")
        .map((part) => encodeURIComponent(part.trim()))
        .join(",");

    const url =
        "https://tastedive.com/api/similar?q=" + query +
        "&type=music&info=1&slimit=1&limit=" + limit +
        "&k=" + process.env.TASTEDIVE_KEY;

    try {
        const response = await fetch(url, {
            headers: { "User-Agent": UA, Accept: "application/json" },
        });
        const text = await response.text();

        if (text.trim().startsWith("<")) {
            return Response.json(
                { error: "TasteDive's host blocked this request" },
                { status: 403 }
            );
        }

        return new Response(text, {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (err) {
        return Response.json({ error: "Could not reach TasteDive" }, { status: 502 });
    }
};