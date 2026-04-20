import React, { useState } from 'react';
import api from '../services/api';

function Register({ onSwitchToLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // שליחת בקשת הרשמה ל-Java (וודא שהשדות תואמים ל-DTO שלך)
      await api.post('/auth/register', {
        username: username,
        email: email,
        passwordHash: password // זוכר? ככה קראנו לזה מקודם
      });
      
      alert("🎉 הרשמה בוצעה בהצלחה! כעת תוכל להתחבר.");
      onSwitchToLogin(); // מעביר את המשתמש למסך הלוגין
    } catch (error) {
      console.error(error);
      alert("שגיאה בהרשמה. ייתכן ששם המשתמש כבר קיים.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>יצירת משתמש חדש 🚀</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input required type="text" placeholder="שם משתמש" value={username} onChange={e => setUsername(e.target.value)} style={styles.input} />
        <input required type="email" placeholder="אימייל" value={email} onChange={e => setEmail(e.target.value)} style={styles.input} />
        <input required type="password" placeholder="סיסמה" value={password} onChange={e => setPassword(e.target.value)} style={styles.input} />
        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'יוצר חשבון...' : 'הירשם עכשיו'}
        </button>
      </form>
      <p style={styles.linkText}>
        כבר יש לך חשבון? <span onClick={onSwitchToLogin} style={styles.link}>התחבר כאן</span>
      </p>
    </div>
  );
}

// עיצוב כהה ומודרני
const styles = {
  card: { backgroundColor: '#1e1e2d', padding: '40px', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0,0,0,0.5)', maxWidth: '350px', margin: '50px auto', textAlign: 'center', color: '#fff' },
  title: { marginBottom: '20px', color: '#00d2ff' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px', borderRadius: '6px', border: '1px solid #323248', backgroundColor: '#2b2b40', color: '#fff', fontSize: '16px', outline: 'none' },
  button: { padding: '12px', backgroundColor: '#00d2ff', color: '#000', fontWeight: 'bold', fontSize: '16px', border: 'none', borderRadius: '6px', cursor: 'pointer', transition: '0.3s' },
  linkText: { marginTop: '20px', fontSize: '14px', color: '#a0a0b2' },
  link: { color: '#00d2ff', cursor: 'pointer', textDecoration: 'underline' }
};

export default Register;