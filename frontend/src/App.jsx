import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import Syllabus from './components/Syllabus';
import Practice from './components/Practice';
import PYQ from './components/PYQ';
import MockTest from './components/MockTest';
import FormulaBook from './components/FormulaBook';
import SpeedTrain from './components/SpeedTrain';
import Tutor from './components/Tutor';

function App() {
  const [tab, setTab] = useState('home');

  return (
    <Router>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0B1220 0%, #121022 55%, #0B1512 100%)',
        color: '#E7F2EC',
        fontFamily: 'system-ui, sans-serif'
      }}>
        <Navbar setTab={setTab} />
        <Routes>
          <Route path="/" element={<Home setTab={setTab} />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/syllabus" element={<Syllabus />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/pyq" element={<PYQ />} />
          <Route path="/mocktest" element={<MockTest />} />
          <Route path="/formulabook" element={<FormulaBook />} />
          <Route path="/speed" element={<SpeedTrain />} />
          <Route path="/tutor" element={<Tutor />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;