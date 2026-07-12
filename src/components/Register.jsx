import React, { useState } from 'react';
import { registerStudent } from '../api';

const Register = ({ onRegister, switchToLogin }) => { // Add prop
  const [form, setForm] = useState({
    studentName: '',
    learningInterest: '',
    level: 'Beginner',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const student = await registerStudent(form);
      onRegister(student);
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h1>📚 Peer to Peer Learning</h1>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="studentName"
          value={form.studentName}
          onChange={handleChange}
          required
        />

        <label>Learning Interest</label>
        <input
          type="text"
          name="learningInterest"
          value={form.learningInterest}
          onChange={handleChange}
          required
        />

        <label>Level</label>
        <select name="level" value={form.level} onChange={handleChange}>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        {error && <div className="info-box" style={{ color: '#e74c3c' }}>{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      {/* New: Link to Login */}
      <div style={{ textAlign: 'center', marginTop: '15px' }}>
        <span>Already have an account? </span>
        <button
          onClick={switchToLogin}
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
          Login here
        </button>
      </div>
    </div>
  );
};

export default Register;