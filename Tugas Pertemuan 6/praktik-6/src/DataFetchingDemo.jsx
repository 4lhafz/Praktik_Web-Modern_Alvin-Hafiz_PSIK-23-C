import React, { useState, useEffect } from "react";

const DataFetchingDemo = () => {
  // State untuk data users, loading, error, user id, dan user detail
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);
  const [userDetail, setUserDetail] = useState(null);

  // Effect untuk fetching semua users (sekali saat mount)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        // Simulasi API call dengan timeout
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Data dummy users
        const dummyUsers = [
          { id: 1, name: "John Doe", email: "john@example.com" },
          { id: 2, name: "Jane Smith", email: "jane@example.com" },
          { id: 3, name: "Bob Johnson", email: "bob@example.com" },
          { id: 4, name: "Alice Brown", email: "alice@example.com" },
        ];

        setUsers(dummyUsers);
      } catch (err) {
        setError("Gagal memuat data users");
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Effect untuk fetching user detail - hanya berdasarkan userId
  useEffect(() => {
    const fetchUserDetail = async () => {
      if (!userId) return;

      try {
        setLoading(true);
        setError(null);

        // Simulasi API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Data dummy user detail
        const dummyUserDetail = {
          id: userId,
          name: `User ${userId}`,
          email: `user${userId}@example.com`,
          phone: `+62 812 3456 789${userId}`,
          address: `JL. Contoh No. ${userId}, Jakarta`,
        };

        setUserDetail(dummyUserDetail);
      } catch (err) {
        setError(`Gagal memuat detail user ${userId}`);
        console.error(`Error fetching user detail ${userId}:`, err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetail();
  }, [userId]);

  // Handler untuk perubahan user id
  const handleUserChange = (event) => {
    setUserId(parseInt(event.target.value));
  };

  return (
    <div className="data-fetching-demo">
      <h2>Demo Data Fetching dengan useEffect</h2>

      {/* Loading State */}
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Memuat data...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {/* Users List */}
      {!loading && !error && (
        <div className="users-section">
          <h3>Daftar Users</h3>
          <div className="users-grid">
            {users.map((user) => (
              <div
                key={user.id}
                className={`user-card ${userId === user.id ? "active" : ""}`}
                onClick={() => setUserId(user.id)}
              >
                <h4>{user.name}</h4>
                <p>{user.email}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* User Detail */}
      {userDetail && (
        <div className="user-detail-section">
          <h3>Detail User</h3>
          <div className="user-selector">
            <label htmlFor="user-select">Pilih User ID:</label>
            <select
              id="user-select"
              value={userId || ""}
              onChange={handleUserChange}
            >
              <option value="">-- Pilih User --</option>
              {[1, 2, 3, 4].map((id) => (
                <option key={id} value={id}>
                  User {id}
                </option>
              ))}
            </select>
          </div>
          <div className="user-detail-card">
            <h4>{userDetail.name}</h4>
            <p>
              <strong>Email:</strong> {userDetail.email}
            </p>
            <p>
              <strong>Phone:</strong> {userDetail.phone}
            </p>
            <p>
              <strong>Address:</strong> {userDetail.address}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataFetchingDemo;
