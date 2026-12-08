import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <>
            <form >
                <h1>Login</h1>
                <p>Let’s login into  your MediCare account first</p>

                <label htmlFor="email">Email</label>
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

                <label htmlFor="password">Password</label>
                <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

                <label htmlFor="Remember-me">Remember me</label>
                <input id="Remember-me" type="checkbox" />

                <Link to="/RecoveryPassword" >Forgot Password</Link>

                <button type="submit">Login</button>
            </form>
            <div className="no-account">
                <span>Don’t have an account?</span>
                <Link to="/Register" >Register Here</Link>
            </div>
        </>
    );
}

export default Login;