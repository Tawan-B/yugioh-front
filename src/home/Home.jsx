import './Home.css'
import { useNavigate } from "react-router-dom";
import Cookies from 'js-cookie'
import { useEffect, useState } from "react"
import { jwtDecode } from "jwt-decode";

const Home = () => {
    const navigate = useNavigate();
    const [cards, setCards] = useState([]); 
    const [username, setUsername] = useState("");
    const [userId, setUserId] = useState(""); 
    const [avatarUrl, setAvatarUrl] = useState("");
    const [toast, setToast] = useState({ show: false, message: "", type: "" });
    const [activeTab, setActiveTab] = useState("market"); 

    const [newCardData, setNewCardData] = useState({
        name: "",
        type: "Monster",
        description: "",
        atk: "",
        def: "",
        price: "",
        imageUrl: ""
    });

    // 🌟 Função em JavaScript Puro (Sem tipagens do TypeScript)
    const showNotification = (message, type = "success") => {
        setToast({ show: true, message, type });
        
        // Se for sucesso, espera o duelista ver o aviso e recarrega a página
        if (type === "success") {
            setTimeout(() => {
                window.location.reload();
            }, 2500);
        } else {
            // Se for erro, apenas esconde o aviso após 3 segundos
            setTimeout(() => {
                setToast({ show: false, message: "", type: "" });
            }, 3000);
        }
    };

    useEffect(() => {
        const token = Cookies.get("token");
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUsername(decoded.name); 
                setUserId(decoded.id);
                setAvatarUrl(decoded.avatar);
            } catch (err) {
                console.log("Erro ao decodificar token:", err);
            }
        }

        const fetchData = async () => {
            try {
                const result = await fetch("http://localhost:5000/api/cartas/aleatorias?limit=15", {
                    method: "GET",
                    headers: { "Content-Type": "application/json" }
                });
                const data = await result.json();
                setCards(data);
            } catch (error) {
                console.log("Erro ao buscar cartas:", error);
            }
        }
        fetchData();
    }, []);

    const handleBuyCard = async (cardId) => {
        console.log("Processing purchase for card:", cardId);

        try {
            const token = Cookies.get("token");
            
            const response = await fetch("http://localhost:5000/api/cartas/comprar", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ userId, cardId })
            });

            const data = await response.json();

            if (response.ok) {
                // Instancia o Toast de Sucesso na tela
                showNotification("Card acquired successfully!", "success");
            } else {
                // Instancia o Toast de Erro
                showNotification(data.error || "Purchase failed.", "error");
            }

        } catch (error) {
            console.error("Critical error during fetch:", error);
            showNotification("Could not connect to the duel server.", "error");
        }
    };

    const handleCreateCard = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:5000/api/cartas/criar", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newCardData)
            });

            const data = await response.json();

            if (!response.ok) {
                alert(`Error: ${data.error}`);
            } else {
                alert(data.message);
                setNewCardData({ name: "", type: "Monster", description: "", atk: "", def: "", price: "", imageUrl: "" });
                setActiveTab("market");
                window.location.reload(); 
            }
        } catch (error) {
            alert("Error connecting to the server.");
        }
    };

    return (
        <div id="home-page-layout">
            <nav id="home-bar">
                <div id="brand">DUELIST ARCHIVE</div>

                <div id="options">
                    <button className={`nav-tab ${activeTab === 'market' ? 'active' : ''}`} onClick={() => setActiveTab("market")}>
                        HOME
                    </button>
                    <button className={`nav-tab ${activeTab === 'create' ? 'active' : ''}`} onClick={() => setActiveTab("create")}>
                        CREATE
                    </button>
                    <button className="nav-tab" onClick={() => navigate("/profile")}>
                        PROFILE
                    </button>
                    <button className="nav-tab" onClick={() => {
                        Cookies.remove("token"); 
                        navigate("/login");
                    }}>
                        LOGOUT
                    </button>
                </div>

                <div id="user-info">
                    <button id="user-avatar-button">
                        <img src={avatarUrl || "/images/card-placeholder.png"} alt="avatar" />
                    </button>
                    <span>{username ? `${username}` : "DUELIST"}</span>
                </div>
            </nav>

            {activeTab === "market" ? (
                <>
                    <main id="main-content">
                        <div className="market-title">
                            <span className="ornament">✦ ✦ ✦</span>
                            <h2>CARD MARKET</h2>
                            <p>Choose a card to add to your collection.</p>
                            <span className="ornament">✦ ✦ ✦</span>
                        </div>
                    </main>

                    <div className="cards-grid">
                        {cards.map((card) => (
                            <div className="card-item" key={card._id}>
                                <div className="card-image">
                                    <img src={card.imageUrl} alt={card.name} />
                                </div>
                                <div className="card-info">
                                    <h3>{card.name}</h3>
                                    {card.type === 'Monster' ? (
                                        <p className="card-stats">
                                            <strong>ATK:</strong> {card.atk} | <strong>DEF:</strong> {card.def}
                                        </p>
                                    ) : (
                                        <p className="card-description">{card.description}</p>
                                    )}
                                    <span className="price">{card.price} DP</span>
                                    <button onClick={() => handleBuyCard(card._id)}>BUY CARD</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div id="create-card-container">
                    <h1>CREATE NEW CARD</h1>
                    <p>Forge a brand new custom card into the database.</p>
                    
                    <form className="create-card-form" onSubmit={handleCreateCard}>
                        <label>Card Name:</label>
                        <input type="text" required value={newCardData.name} onChange={(e) => setNewCardData({...newCardData, name: e.target.value})} />

                        <label>Card Type:</label>
                        <select value={newCardData.type} onChange={(e) => setNewCardData({...newCardData, type: e.target.value})}>
                            <option value="Monster">Monster</option>
                            <option value="Spell">Spell</option>
                            <option value="Trap">Trap</option>
                        </select>

                        <label>Image URL:</label>
                        <input type="text" required value={newCardData.imageUrl} onChange={(e) => setNewCardData({...newCardData, imageUrl: e.target.value})} />

                        <label>Price (DP):</label>
                        <input type="number" required value={newCardData.price} onChange={(e) => setNewCardData({...newCardData, price: e.target.value})} />

                        {newCardData.type === "Monster" ? (
                            <div className="stats-row">
                                <div className="stat-field">
                                    <label>ATK:</label>
                                    <input type="number" required value={newCardData.atk} onChange={(e) => setNewCardData({...newCardData, atk: e.target.value})} />
                                </div>
                                <div className="stat-field">
                                    <label>DEF:</label>
                                    <input type="number" required value={newCardData.def} onChange={(e) => setNewCardData({...newCardData, def: e.target.value})} />
                                </div>
                            </div>
                        ) : (
                            <>
                                <label>Description / Effect:</label>
                                <textarea rows={4} value={newCardData.description} onChange={(e) => setNewCardData({...newCardData, description: e.target.value})} />
                            </>
                        )}

                        <button className="generate-button" type="submit">
                            GENERATE CARD
                        </button>
                    </form>
                </div>
            )}
            
            {toast.show && (
                <div className={`toast-notification ${toast.type}`}>
                    {toast.message}
                </div>
            )}
        </div>
    )
}

export default Home;