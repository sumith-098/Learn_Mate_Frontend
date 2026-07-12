const API_BASE = "http://localhost:8080";

export const registerStudent = async (studentData) => {
  const res = await fetch(`${API_BASE}/api/students/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(studentData),
  });
  if (!res.ok) throw new Error('Registration failed');
  return res.json();
};

// NEW: Fetch existing student by ID
export const getStudent = async (studentId) => {
  const res = await fetch(`${API_BASE}/api/students/${studentId}`);
  if (!res.ok) throw new Error('Student not found');
  return res.json();
};

export const joinRoom = async (joinData) => {
  const res = await fetch(`${API_BASE}/matching/rooms/join`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(joinData),
  });
  if (!res.ok) throw new Error('Join room failed');
  return res.json();
};

export const leaveRoom = async (studentId) => {
  const res = await fetch(`${API_BASE}/matching/rooms/leave/${studentId}`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Leave room failed');
  return res.text();
};