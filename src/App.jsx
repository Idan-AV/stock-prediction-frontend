import React, { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Home from './components/Home'; // הייבוא החדש שלנו

function App() {
  // המצבים האפשריים עכשיו: 'login', 'register', 'home', 'dashboard'
  const [currentView, setCurrentView] = useState(localStorage.getItem('token') ? 'home' : 'login');

  const handleLogout = () => {
    localStorage.removeItem('token');
    setCurrentView('login');
  };

  return (
    <div style={{ fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif', backgroundColor: '#151521', minHeight: '100vh', margin: 0, padding: '20px', boxSizing: 'border-box' }}>
      
      {/* תפריט ניווט עליון - מופיע רק אם המשתמש מחובר */}
      {localStorage.getItem('token') && (
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1000px', margin: '0 auto 40px', padding: '15px 20px', backgroundColor: '#1e1e2d', borderRadius: '12px' }}>
          <h1 style={{ color: '#00d2ff', fontSize: '1.5rem', margin: 0, cursor: 'pointer' }} onClick={() => setCurrentView('home')}>
            AI Trade Pro
          </h1>
          <div style={{ display: 'flex', gap: '20px' }}>
            <button onClick={() => setCurrentView('home')} style={navButtonStyle(currentView === 'home')}>מסך ראשי</button>
            <button onClick={() => setCurrentView('dashboard')} style={navButtonStyle(currentView === 'dashboard')}>לוח בקרה (חיזוי)</button>
            <button onClick={handleLogout} style={{ ...navButtonStyle(false), color: '#ff4d4d' }}>התנתק</button>
          </div>
        </nav>
      )}

      {/* כותרת למסכי לוגין/הרשמה בלבד */}
      {!localStorage.getItem('token') && (
        <header style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: '#00d2ff', fontSize: '2.5rem', margin: 0, textShadow: '0 0 10px rgba(0, 210, 255, 0.3)' }}>
            AI Trade Pro
          </h1>
          <p style={{ color: '#a0a0b2', margin: '5px 0' }}>מערכת חכמה לחיזוי מניות</p>
        </header>
      )}

      <main style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {currentView === 'login' && <Login onLoginSuccess={() => setCurrentView('home')} onSwitchToRegister={() => setCurrentView('register')} />}
        {currentView === 'register' && <Register onSwitchToLogin={() => setCurrentView('login')} />}
        {currentView === 'home' && <Home onNavigateToDashboard={() => setCurrentView('dashboard')} />}
        {currentView === 'dashboard' && <Dashboard />}
      </main>

    </div>
  );
}

// פונקציית עזר לעיצוב כפתורי הניווט (מסמנת את הכפתור הפעיל)
const navButtonStyle = (isActive) => ({
  backgroundColor: 'transparent',
  border: 'none',
  color: isActive ? '#00d2ff' : '#a0a0b2',
  fontSize: '1rem',
  fontWeight: isActive ? 'bold' : 'normal',
  cursor: 'pointer',
  padding: '5px 10px',
  borderBottom: isActive ? '2px solid #00d2ff' : 'none',
  transition: '0.3s'
});

export default App;