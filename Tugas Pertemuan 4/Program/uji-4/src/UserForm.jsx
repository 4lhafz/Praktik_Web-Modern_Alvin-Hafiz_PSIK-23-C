// src/components/UserForm/UserForm.jsx
import React, { useState } from "react";
import "./UserForm.css";

const UserForm = () => {
  // Multiple state variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [users, setUsers] = useState([]);

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi sederhana
    if (!name || !email || !age) {
      alert("Harap isi semua field!");
      return;
    }

    // Tambah user baru
    const newUser = {
      id: Date.now(),
      name,
      email,
      age: parseInt(age),
      isSubscribed,
      registeredAt: new Date().toLocaleDateString(),
    };

    // Update state users
    setUsers((prevUsers) => [...prevUsers, newUser]);

    // Reset form
    setName("");
    setEmail("");
    setAge("");
    setIsSubscribed(false);
  };

  // Delete user
  const deleteUser = (userId) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
  };

  return (
    <div className="form-container">
      <h2>User Registration Form</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Masukkan usia"
            min="0"
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="subscribe"
            checked={isSubscribed}
            onChange={(e) => setIsSubscribed(e.target.checked)}
          />
          <label htmlFor="subscribe">Subscribe to newsletter</label>
        </div>

        <button type="submit" className="submit-btn">
          Submit User
        </button>
      </form>

      {/* Display registered users */}
      <div className="users-list">
        {users.length === 0 ? (
          <p className="no-users">Belum ada user yang terdaftar.</p>
        ) : (
          <>
            <h3>Registered Users ({users.length})</h3>
            <div className="users-grid">
              {users.map((user) => (
                <div key={user.id} className="user-card">
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="delete-btn"
                  >
                    &times;
                  </button>
                  <h4>{user.name}</h4>
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>Age:</strong> {user.age}
                  </p>
                  <p>
                    <strong>Subscribed:</strong>{" "}
                    {user.isSubscribed ? "Yes" : "No"}
                  </p>
                  <small className="small">
                    Registered: {user.registeredAt}
                  </small>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UserForm;
