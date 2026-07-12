import React, { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const [student, setStudent] = useState(null);
  const [showLogin, setShowLogin] = useState(true); // true = Login, false = Register

  const handleLogin = (studentData) => {
    setStudent(studentData);
  };

  const handleRegister = (studentData) => {
    setStudent(studentData);
  };

  const handleLogout = () => {
    setStudent(null);
    setShowLogin(true);
  };

  const switchToRegister = () => setShowLogin(false);
  const switchToLogin = () => setShowLogin(true);

  if (student) {
    return <Dashboard student={student} onLogout={handleLogout} />;
  }

  return (
    <>
      {showLogin ? (
        <Login onLogin={handleLogin} switchToRegister={switchToRegister} />
      ) : (
        <Register onRegister={handleRegister} switchToLogin={switchToLogin} />
      )}
    </>
  );
}

export default App;