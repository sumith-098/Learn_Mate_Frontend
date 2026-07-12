import React, { useState } from 'react';
import ChatBox from './ChatBox';
import { joinRoom,leaveRoom} from '../api';
const Dashboard = ({ student, onLogout }) => {
  const [joinData, setJoinData] = useState({
    studentId: student.studentId,
    skill: student.learningInterest || '',
    level: student.level || 'Beginner',
  });
  const [roomInfo, setRoomInfo] = useState(null); // { roomCode, roomId, matched, message, tutorId }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleJoin = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await joinRoom({
        studentId: joinData.studentId,
        skill: joinData.skill,
        level: joinData.level,
      });
      setRoomInfo(response);
    } catch (err) {
      console.error('Join failed:', err.message);
      setError(err.message || 'Failed to join room');
    } finally {
      setLoading(false);
    }
  };

  const handleLeave = async () => {
    try {
      await leaveRoom(student.studentId);
      setRoomInfo(null);
    } catch (err) {
      alert('Leave failed: ' + err.message);
    }
  };

  if (roomInfo && roomInfo.matched) {
    // Show chat room
    return (
      <ChatBox
        student={student}
        roomCode={roomInfo.roomCode}
        onLeave={handleLeave}
      />
    );
  }

  return (
    <div className="card">
      <h1>👋 Welcome, {student.studentName}</h1>
      <div className="info-box">
        <strong>Student ID:</strong> {student.studentId} &nbsp;|&nbsp;
        <strong>Interest:</strong> {student.learningInterest} &nbsp;|&nbsp;
        <strong>Level:</strong> {student.level}
      </div>

      <button className="danger" onClick={onLogout} style={{ marginBottom: '20px', width: 'auto' }}>
        Logout
      </button>

      <h2>Find a Learning Partner</h2>
      <form onSubmit={(e) => { e.preventDefault(); handleJoin(); }}>
        <label>Skill / Interest</label>
        <input
          type="text"
          value={joinData.skill}
          onChange={(e) => setJoinData({ ...joinData, skill: e.target.value })}
          required
        />

        <label>Level</label>
        <select
          value={joinData.level}
          onChange={(e) => setJoinData({ ...joinData, level: e.target.value })}
        >
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        {error && <div className="info-box" style={{ color: '#e74c3c' }}>{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Joining...' : 'Join Room'}
        </button>
      </form>

      {roomInfo && !roomInfo.matched && (
        <div className="info-box" style={{ marginTop: '15px' }}>
          <span className="status-badge waiting">Waiting for match</span>
          <p>{roomInfo.message || 'No match found yet. Please wait or try again.'}</p>
          <button onClick={handleJoin} style={{ marginTop: '10px', width: 'auto' }}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;