import { useState } from "react"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "./firebase"
import "./Auth.css"

function Login({ onSuccess, goSignUp }) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    function loginUser(e) {
        e.preventDefault()
        signInWithEmailAndPassword(auth, email, password)
            .then(() => {
                onSuccess()
            })
            .catch((error) => {
                console.error(error.code, error.message)
                setError(error.message)
            })
    }

    return (
        <div className="auth-container">
            <h1>Log in</h1>
            <form onSubmit={loginUser}>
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
                <button type="submit">Log in</button>
            </form>
            {error && <p className="auth-error">{error}</p>}
            <p>New user? <button type="button" className="link-button" onClick={goSignUp}>Sign up here</button></p>
        </div>
    )
}

export default Login