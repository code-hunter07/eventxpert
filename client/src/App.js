import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Login from './Pages/Login';
import Register from './Pages/Register';
import AdminPanel from './Pages/AdminPanel';
import BookingPage from './Pages/BookingPage';
import CheckStatus from './Pages/CheckStatus';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/book/:eventId" element={<BookingPage />} />
          <Route path="/check-status" element={<CheckStatus />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
