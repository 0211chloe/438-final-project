import { useState, useEffect } from "react"
import { Routes, Route, Navigate, useNavigate } from "react-router-dom"
import { onAuthStateChanged, signOut } from "firebase/auth"
import { collection, addDoc, deleteDoc, doc, getDocs, query, where } from "firebase/firestore"
import { auth, db } from "./firebase"
import { getArtists } from "./tastedive"
import NavBar from "./NavBar"
import SearchForm from "./SearchForm"
import ResultsPage from "./ResultsPage"
import FavoritesPage from "./FavoritesPage"
import Login from "./Login"
import SignUp from "./SignUp"

export default function App() {
  const [artists, setArtists] = useState([])
  const [titles, setTitles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [user, setUser] = useState(null)
  const [favorites, setFavorites] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(u))
  }, [])

  useEffect(() => {
    async function getFavoritesFromDb() {
      try {
        const q = query(collection(db, "favorites"), where("userId", "==", user.uid))
        const querySnapshot = await getDocs(q)
        const fetchedFavorites = querySnapshot.docs.map((fav) => ({ ...fav.data(), id: fav.id }))
        setFavorites(fetchedFavorites)
      } catch (e) {
        console.error("Error getting favorites: ", e)
      }
    }
    if (user) {
      getFavoritesFromDb()
    } else {
      setFavorites([])
    }
  }, [user])

  function handleSearch(searchTitles, count) {
    setLoading(true)
    setError("")
    getArtists(searchTitles, Number(count))
      .then((results) => {
        if (results.length === 0) {
          setError("No results found. Check spelling or try a different type.")
        } else {
          setArtists(results)
          setTitles(searchTitles.filter((t) => t.name.trim() !== "").map((t) => t.name.trim()))
          navigate("/results")
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  async function addFavorite(artist) {
    if (!user) {
      navigate("/login")
      return
    }
    const source = titles.join(", ")
    try {
      const favRef = await addDoc(collection(db, "favorites"), {
        userId: user.uid,
        name: artist.name,
        yID: artist.yID,
        yUrl: artist.yUrl,
        source: source,
      })
      const newFavorites = favorites.concat([
        { id: favRef.id, userId: user.uid, name: artist.name, yID: artist.yID, yUrl: artist.yUrl, source: source },
      ])
      setFavorites(newFavorites)
    } catch (e) {
      console.error("Error adding favorite: ", e)
    }
  }

  async function removeFavorite(fav) {
    try {
      await deleteDoc(doc(db, "favorites", fav.id))
      setFavorites(favorites.filter((f) => f.id !== fav.id))
    } catch (e) {
      console.error("Error removing favorite: ", e)
    }
  }

  return (
    <div>
      <NavBar user={user} onLogout={() => signOut(auth)} />
      <div style={{ textAlign: "center" }}>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        <Routes>
          <Route path="/" element={<SearchForm onSearch={handleSearch} />} />
          <Route
            path="/results"
            element={
              artists.length === 0 ? (
                <Navigate to="/" replace />
              ) : (
                <ResultsPage
                  titles={titles}
                  artists={artists}
                  favorites={favorites}
                  onFavorite={addFavorite}
                  onUnfavorite={removeFavorite}
                />
              )
            }
          />
          <Route
            path="/favorites"
            element={<FavoritesPage user={user} favorites={favorites} onUnfavorite={removeFavorite} />}
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </div>
    </div>
  )
}