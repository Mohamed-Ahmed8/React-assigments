import { useState } from "react";

const LoginForm = () => {
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const login = () => {
        if (userName && password) {
            setIsLoggedIn(true);

        }
    }
    const logout = () => {
        setUserName('');
        setPassword('');
        setIsLoggedIn(false);
    }

    if(isLoggedIn){
        return (
            <div>
                <h1>Welcome Back {userName}</h1>
                <button onClick={logout}>Logout</button>
            </div>
        )
    }
    return (
        <div>
            <h2>Login Form</h2>
            <label>User-Name:</label>
            <input type="text" placeholder="Enter userName" value={userName} onChange={(e)=>setUserName(e.target.value)} required /> <br />
            <label>Password:</label>
            <input type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)} required /> <br />
            <button onClick={login}>Login</button>

        </div>
    )
}
export default LoginForm;