import { useState } from "react"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { Link, useNavigate } from "react-router-dom"
import { auth } from "./firebase"
import "./Auth.css"

function SignUp() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    function signUpUser(e) {
        e.preventDefault()
        createUserWithEmailAndPassword(auth, email, password)
            .then(() => {
                navigate("/")
            })
            .catch((error) => {
                console.error(error.code, error.message)
                setError(error.message)
            })
    }

    return (
        <div className="auth-container">
            <h1>Sign up</h1>
            <form onSubmit={signUpUser}>
                <label htmlFor="email">Email: </label>
                <input value={email}
                    type="email" id="email" name="email"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <label htmlFor="password">Password: </label>
                <input value={password}
                    type="password" id="password" name="password"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit">Sign up</button>
            </form>
            {error && <p className="auth-error">{error}</p>}
            <p>Already have an account? <Link to="/login">Log in</Link></p>
        </div>
    )
}

export default SignUp