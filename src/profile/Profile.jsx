import './Profile.css';
import { useNavigate } from "react-router-dom";
import Cookies from 'js-cookie';
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

const Profile = () => {
    const navigate = useNavigate();
    const [profileData, setProfileData] = useState(null);
    const [userId, setUserId] = useState("");
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState({ show: false, message: "", type: "" });

    const showNotification = (message, type = "success") => {
        setToast({ show: true, message, type });
        
        if (type === "success") {
            setTimeout(() => {
                setToast({ show: false, message: "", type: "" });
                fetchProfile(userId);
            }, 2500);
        } else {
            setTimeout(() => {
                setToast({ show: false, message: "", type: "" });
            }, 3000);
        }
    };

    useEffect(() => {
        const token = Cookies.get("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const decoded = jwtDecode(token);
            setUserId(decoded.id);
            fetchProfile(decoded.id);
        } catch (err) {
            console.log("Erro ao decodificar token:", err);
            navigate("/login");
        }
    }, [userId]);

    const fetchProfile = async (id) => {
        if (!id) return;
        try {
            const response = await fetch(`http://localhost:5000/api/usuarios/perfil/${id}`);
            const data = await response.json();
            
            if (response.ok) {
                setProfileData(data);
            } else {
                showNotification("Error loading duelist profile.", "error");
            }
        } catch (error) {
            console.log("Erro ao conectar com o servidor:", error);
            showNotification("Could not connect to the duel server.", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleRefundCard = async (cardId) => {
        try {
            const response = await fetch("http://localhost:5000/api/cartas/reembolsar", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userId: userId,
                    cardId: cardId
                })
            });

            const data = await response.json();

            if (response.ok) {
    showNotification("Card refunded successfully! DP returned.", "success");
} else {
    showNotification(data.error || "Refund failed.", "error");
}
        } catch (error) {
            showNotification("Error processing the refund.", "error");
        }
    };

    if (loading) {
        return (
            <div className="loading">
                Loading Duelist Profile...
            </div>
        );
    }

    return (
        <div id="profile-page-layout">
            <button className="btn-back" onClick={() => navigate("/home")}>
                RETURN TO THE MARKET
            </button>

            {profileData && (
                <>
                    <div className="profile-header">
                        <h1>DUELIST ARCHIVE</h1>
                        <h2>NAME: {profileData.fullName}</h2>
                        <p><strong>Duelist ID:</strong> {profileData.duelistCode}</p>
                        <p><strong>Available DP:</strong> <span className="balance">
                            {profileData.balance} DP
                        </span></p>
                    </div>

                    <div className="collection-title">
                        <h2>MY COLLECTION</h2>
                        <p>
                            {profileData.cards.length} cards owned
                        </p>
                    </div>
                    
                    {profileData.cards.length === 0 ? (
                        <div className="empty-collection">
                            <h2>No Cards Found</h2>
                            <p>
                                Visit the Card Market and begin building your collection.
                            </p>
                        </div>
                    ) : (
                        <div className="deck-grid">
                            {profileData.cards.map((card, index) => (
                                <div className="deck-card" key={index}>
                                    <img src={card.imageUrl} alt={card.name} />
                                    <h3>{card.name}</h3>
                                    <p style={{ color: '#ff9800' }}>{card.price} DP</p>
                                    
                                    <button 
                                        className="btn-refund" 
                                        onClick={() => handleRefundCard(card._id)}
                                    >
                                        REFUND CARD
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}

            {toast.show && (
                <div className={`toast-notification ${toast.type}`}>
                    {toast.message}
                </div>
            )}
        </div>
    );
};

export default Profile;