import { useState } from 'react';
import { BrowserRouter , Route, Routes, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App




// Primary Colors (Main Theme Colors)
// #024873 - Dark Teal (Logo Color, primary brand color)
// #027373 - Aquatic Green (Accent for buttons or active states)
// Background Colors
// #F3F4F6 - Soft Off-White (Main background for light mode)
// #3E4B51 - Charcoal Gray (Main background for dark mode or text contrast)
// Task Priority Colors
// #73A702 - Lime Green (Low-priority tasks, success state)
// #FFB547 - Warm Yellow-Orange (Medium-priority tasks, warnings)
// #730202 - Deep Red (High-priority tasks, errors)
// Neutral and Text Colors
// #FFFFFF - Pure White (Cards, modals, or sections for clarity)
// #1E293B - Deep Gray-Blue (Primary text)
// #64748B - Muted Gray-Blue (Secondary text or labels)---> rgb(116 132 154 / 67%)
// Hover and Interactive States
// #E6F2FF - Pale Sky Blue (Hover or focus states on interactive elements)
// #022D73 - Deep Navy Blue (Subtle hover effect for buttons and links)
