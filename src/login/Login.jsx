import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./Login.css"
import Cookies from 'js-cookie'

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loginMessage, setLoginMessage] = useState("");

    const sendRequest = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:5000/api/usuarios/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const json = await response.json();

            if (response.ok) {
                Cookies.set('token', json.token, { expires: 7 }); // Salva o token gerado pelo JWT
                setLoginMessage("User Successfully Logged In!");
                setTimeout(() => navigate("/home"), 1000);
            } else {
                setLoginMessage(`Erro: ${json.error || 'Invalid Credentials'}`);
            }
        } catch (error) {
            setLoginMessage("Connection Error. Server Unavailable");
            console.error(error);
        }
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };
    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    };

    return (
        <div id="login-page" className="login-page">
            <div className="login-container">
                
                <div className="left-container">
                    <img 
        src="/images/logo-title.png" 
        alt="Duelist Archive Logo" 
        className="login-logo" 
    />

                    <div className="form-container">
                        
                        <form onSubmit={sendRequest}>

                            <div className="form-group">
                                <i className="fa fa-ankh"></i>
                                <input
                                    value={email}
                                    onChange={handleEmailChange}
                                    type="text"
                                    id="userEmail"
                                    name="userEmail"
                                    placeholder="Email"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <i className="fa fa-eye"></i>
                                <input
                                    value={password}
                                    onChange={handlePasswordChange}
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="Password"
                                    required
                                />
                            </div>

                            <button className="submit-button" type="submit">
                                START DUEL
                            </button>
                        </form>

                        {loginMessage && (
                            <p
                                className={`login-message ${
                                    loginMessage.includes("Successfully") ? "success" : "error"
                                }`}
                            >
                                {loginMessage}
                            </p>
                        )}
                    </div>
                </div>

                <div className="right-container">
                    <img
                        src="/images/eye.png"
                        alt="Art"
                        className="arte"
                    />
                    <h1>New Duelist?</h1>
                    <p>
                        Every Duel Begins With A Single Card
                    </p>
                    <button
                        onClick={() => navigate('/sign-up')}
                    >
                        JOIN
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;