import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// נתונים מדומים (Mock Data) כדי שהגרף ייראה טוב מיד
const mockData = [
  { time: '09:30', price: 150.2 }, { time: '10:00', price: 152.5 },
  { time: '10:30', price: 151.8 }, { time: '11:00', price: 154.0 },
  { time: '11:30', price: 153.2 }, { time: '12:00', price: 157.1 },
  { time: '12:30', price: 156.5 }, { time: '13:00', price: 159.8 },
  { time: '13:30', price: 162.0 }, { time: '14:00', price: 161.5 },
  { time: '14:30', price: 165.4 }, { time: '15:00', price: 168.2 },
];

function Home({ onNavigateToDashboard }) {
  return (
    <div style={{ textAlign: 'center', color: '#fff', animation: 'fadeIn 1s' }}>
      
      <h2 style={{ fontSize: '2.5rem', color: '#00d2ff', marginBottom: '10px' }}>
        העתיד של המסחר כבר כאן
      </h2>
      <p style={{ color: '#a0a0b2', fontSize: '1.2rem', marginBottom: '40px' }}>
        גלה הזדמנויות השקעה עם מודל ה-AI המתקדם שלנו.
      </p>

      {/* אזור הגרף */}
      <div style={{ backgroundColor: '#1e1e2d', padding: '20px', borderRadius: '12px', height: '300px', width: '100%', maxWidth: '800px', margin: '0 auto 40px', boxShadow: '0 8px 16px rgba(0,0,0,0.5)' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#00d2ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="time" stroke="#a0a0b2" />
            <YAxis domain={['dataMin - 2', 'dataMax + 2']} stroke="#a0a0b2" hide />
            <Tooltip contentStyle={{ backgroundColor: '#2b2b40', border: 'none', borderRadius: '8px', color: '#fff' }} />
            <Area type="monotone" dataKey="price" stroke="#00d2ff" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* כפתור הפעולה (Call to Action) */}
      <button 
        onClick={onNavigateToDashboard}
        style={{
          padding: '15px 40px',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          backgroundColor: '#00d2ff',
          color: '#000',
          border: 'none',
          borderRadius: '30px',
          cursor: 'pointer',
          boxShadow: '0 0 20px rgba(0, 210, 255, 0.4)',
          transition: 'transform 0.2s'
        }}
        onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={e => e.target.style.transform = 'scale(1)'}
      >
        התחל לחזות מניות עכשיו 🚀
      </button>

    </div>
  );
}

export default Home;