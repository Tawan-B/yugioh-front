import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css"; 

const SignUp = () => {
    const navigate = useNavigate();
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [cpf, setCpf] = useState("");
    const [password, setPassword] = useState("");
    const [registerMessage, setRegisterMessage] = useState("");

    const sendRequest = async (e) => {
        e.preventDefault();
        setRegisterMessage("Tentando cadastrar usuário...");

        try {
            const response = await fetch('http://localhost:5000/api/usuarios/signup', { 
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    fullName: name, 
                    email, 
                    duelistCode: cpf, 
                    password,
                    avatarUrl: selectedAvatar
                }), 
            });

            const json = await response.json();

            if (response.ok) {
                setRegisterMessage("Registered successfully!");
                setTimeout(() => navigate("/login"), 2000);
            } else {
                setRegisterMessage(`Erro: ${json.error || 'Registration failed. Please try again.'}`);
            }
        } catch (error) {
            setRegisterMessage("Connection error. Server unavailable.");
            console.error("Registration error:", error);
        }
    };
    
    const handleLoginNavigation = () => {
        navigate('/login');
    };

    const avatarOptions = [
    { id: 1, url: "https://ms.yugipedia.com//thumb/c/c4/YamiYugi-DULI.png/181px-YamiYugi-DULI.png" },
    { id: 2, url: "https://ms.yugipedia.com//thumb/b/b3/SetoKaiba-DULI.png/222px-SetoKaiba-DULI.png" },
    { id: 3, url: "https://ms.yugipedia.com//thumb/1/1f/JoeyWheeler-DULI.png/188px-JoeyWheeler-DULI.png" },
    { id: 4, url: "https://ms.yugipedia.com//thumb/8/85/BanditKeith-DULI.png/164px-BanditKeith-DULI.png" },
    { id: 5, url: "https://ms.yugipedia.com//thumb/e/e5/MaximillionPegasus-DULI.png/161px-MaximillionPegasus-DULI.png" }
];

    const [selectedAvatar, setSelectedAvatar] = useState(avatarOptions[0].url);

    return (
        <div id="signup-page" className="login-page signup-layout"> 
            <div className="login-container">
                
                <div className="left-container signup-side"> 
                    <img
                        src="/images/circle.png"
                        alt="Art"
                        className="gif-personagem"
                    />
                    
                    <p>
                        Already part of the game? Sign in and trust the heart of the cards!
                    </p>
                    <button
                        onClick={handleLoginNavigation}
                    >
                        RETURN
                    </button>
                </div>

                <div className="right-container register-form-side">

                    <div className="form-container">
                        
                        <form onSubmit={sendRequest}>

                            <div className="form-group">
                                <i className="fas fa-user"></i> 
                                <input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    type="text"
                                    placeholder="Full Name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <i className="fas fa-envelope"></i> 
                                <input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email"
                                    placeholder="Email"
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <i className="fas fa-id-card"></i> 
                                <input
                                    value={cpf}
                                    onChange={(e) => setCpf(e.target.value)}
                                    type="text"
                                    placeholder="DUELIST NAME"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <i className="fas fa-lock"></i>
                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    placeholder="Password"
                                    required
                                />
                            </div>

                            <div className="avatar-selection">
  <p>Choose your Duelist Icon:</p>
<div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
  {avatarOptions.map((avatar) => (
    <img 
      key={avatar.id}
      src={avatar.url} 
      alt="Option"
      className="avatar-choice"
      onClick={() => setSelectedAvatar(avatar.url)}
      style={{ 
        width: '70px', 
        height: '70px', 
        borderRadius: '50%', 
        cursor: 'pointer',
        
        objectFit: 'cover',
        objectPosition: 'center top',
        
        border: selectedAvatar === avatar.url ? '3px solid #ff9800' : '1px solid #444',
        animation: 'none', 
        transform: 'none'
      }}
    />
  ))}
</div>
</div>

                            <button className="submit-button" type="submit">
                                JOIN
                            </button>
                        </form>

                        {registerMessage && (
                            <p 
                            className={`login-message ${registerMessage.toLowerCase().includes("success") ? "success" : "error"}`}
                            >
                                {registerMessage}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>

        
    );
};

export default SignUp;