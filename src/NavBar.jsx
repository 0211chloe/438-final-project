export default function NavBar({ goHome }) {
    return(
        <button onClick={goHome} style ={{ borderRadius: "5px" }}>ArtistRec</button>
    )
}