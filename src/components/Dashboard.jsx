import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Dashboard() {
  const [symbol, setSymbol] = useState('');
  const [prediction, setPrediction] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchHistory = async () => {
    try {
      const response = await api.get('/predictions/history');
      setHistory(response.data);
    } catch (err) {
      console.error("Failed to fetch history", err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

 const handlePredict = async (e) => {
    e.preventDefault();
    
    // ניקוי רווחים והפיכה לאותיות גדולות
    const cleanSymbol = symbol.trim().toUpperCase();

    // 1. בדיקה אם השדה ריק
    if (!cleanSymbol) {
      return alert("נא להזין סימול מניה.");
    }

    // 2. ולידציה עם Regex: רק אותיות באנגלית (A-Z), בין 1 ל-6 תווים
    const symbolRegex = /^[A-Z]{1,6}$/;
    if (!symbolRegex.test(cleanSymbol)) {
      return alert("סימול לא תקין ❌ יש להזין רק אותיות באנגלית (למשל: AAPL, TSLA).");
    }

    setLoading(true);
    try {
      const response = await api.post('/predictions/predict', {
        symbol: cleanSymbol // שולחים את המניה הנקייה
      });
      
      setPrediction(response.data);
      setSymbol(''); 
      fetchHistory(); 
    } catch (err) {
      console.error(err);
      
      // 3. טיפול בשגיאה שחוזרת מהשרת (למשל אם המניה לא קיימת ב-Yahoo)
      if (err.response && err.response.status === 400) {
        alert("המניה לא נמצאה 🧐 וודא שהסימול באמת קיים בשוק ההון.");
      } else {
        alert("שגיאה בביצוע החיזוי. וודא ששרת הפייתון דולק!");
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return 'אין תאריך';
    const d = new Date(dateValue);
    return isNaN(d.getTime()) ? String(dateValue) : d.toLocaleString('he-IL');
  };

  // פונקציה לבחירת צבע לפי ההמלצה (ירוק לקנייה, אדום למכירה)
  const getRecommendationStyle = (rec) => {
    if (rec === 'BUY') return { color: '#28a745', fontWeight: 'bold' }; // ירוק
    if (rec === 'SELL') return { color: '#dc3545', fontWeight: 'bold' }; // אדום
    return { color: '#ffc107', fontWeight: 'bold' }; // צהוב לשאר המקרים (HOLD)
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: 'auto', direction: 'rtl', color: '#fff' }}>
      
      <section style={{ backgroundColor: '#1e1e2d', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.3)', marginBottom: '30px', textAlign: 'center' }}>
        <h3 style={{ marginTop: 0, color: '#00d2ff' }}>ביצוע תחזית חדשה</h3>
        <form onSubmit={handlePredict} style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <input 
            type="text" 
            placeholder="הכנס סימול (למשל: AAPL)" 
            value={symbol} 
            onChange={(e) => setSymbol(e.target.value)}
            style={{ padding: '12px', width: '250px', backgroundColor: '#2b2b40', color: '#fff', border: '1px solid #323248', borderRadius: '6px', fontSize: '16px', outline: 'none' }}
          />
          <button 
            type="submit" 
            disabled={loading} 
            style={{ 
              padding: '12px 25px', backgroundColor: '#00d2ff', color: '#000', fontWeight: 'bold', border: 'none', borderRadius: '6px', cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'מריץ מודל AI...' : 'חזה מניה!'}
          </button>
        </form>
      </section>

      <section style={{ backgroundColor: '#1e1e2d', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
        <h3 style={{ marginTop: 0, color: '#00d2ff' }}>היסטוריית התחזיות שלי</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px', textAlign: 'right' }}>
          <thead>
            <tr style={{ backgroundColor: '#2b2b40', color: '#a0a0b2', borderBottom: '2px solid #323248' }}>
              <th style={{ padding: '15px' }}>מניה</th>
              <th style={{ padding: '15px' }}>תאריך</th>
              <th style={{ padding: '15px' }}>מחיר נוכחי ($)</th>
              <th style={{ padding: '15px' }}>מחיר חזוי ($)</th>
              <th style={{ padding: '15px' }}>המלצה</th>
              <th style={{ padding: '15px' }}>סיבה</th>
            </tr>
          </thead>
          <tbody>
            {history.length > 0 ? history.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #323248', transition: 'background-color 0.2s' }}>
                <td style={{ padding: '15px', fontWeight: 'bold', color: '#fff' }}>{item.symbol}</td>
                <td style={{ padding: '15px', color: '#a0a0b2' }}>{formatDate(item.createdAt)}</td>
                <td style={{ padding: '15px', color: '#fff' }}>{item.currentPrice?.toFixed(2)}</td>
                <td style={{ padding: '15px', color: '#fff' }}>{item.predictedPrice?.toFixed(2)}</td>
                <td style={{ padding: '15px' }}>
                  {item.recommendation ? (
                    <span style={getRecommendationStyle(item.recommendation)}>
                      {item.recommendation}
                    </span>
                  ) : (
                    <span style={{ color: '#a0a0b2' }}>⏳ Pending</span>
                  )}
                </td>
                <td style={{ padding: '15px', fontSize: '0.9em', color: '#a0a0b2' }}>{item.reason}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" style={{ padding: '30px', textAlign: 'center', color: '#a0a0b2' }}>טרם בוצעו תחזיות. זה הזמן להתחיל!</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Dashboard;