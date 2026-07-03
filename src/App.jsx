import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './login/Login.jsx';
import Home from './home/Home.jsx';
import SignUp from './sign-up/SignUp.jsx'
import Profile from './profile/Profile.jsx'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
