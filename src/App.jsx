
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home'
import Profile from "./pages/Profile";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Header from "./components/Header"


function App() {
  return (
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Profile" element={<Profile/>} />
        <Route path="/Sign_in" element={<SignIn />} />
        <Route path="/Sign_out" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
