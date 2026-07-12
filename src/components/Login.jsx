import React, { useState } from 'react';
import { getStudent } from '../api';

const Login = ({ onLogin, switchToRegister }) => {
  const [studentId, setStudentId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const student = await getStudent(studentId);
      onLogin(student);
    } catch (err) {
      setError(err.message || 'Invalid Student ID');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h1>📚 Peer to Peer Learning</h1>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Student ID</label>
        <input
          type="number"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter your Student ID"
          required
        />

        {error && <div className="info-box" style={{ color: '#e74c3c' }}>{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '15px' }}>
        <span>Don't have an account? </span>
        <button
          onClick={switchToRegister}
          style={{
            background: 'none',
            border: 'none',
            color: '#3498db',
            textDecoration: 'underline',
            cursor: 'pointer',
            width: 'auto',
            padding: '0',
            fontSize: '16px',
          }}
        >
          Register here
        </button>
      </div>
    </div>
  );
};

export default Login;