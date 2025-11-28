import React, { useEffect, useState } from 'react';
import { getAllUsers } from '../services/api';
import './UserList.css';

const UserList = ({ onUserSelect, selectedUserName, onLoadComplete }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Pequeño delay para evitar race condition con otras peticiones
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const data = await getAllUsers();
        
        if (isMounted) {
          // Backend devuelve un array de objetos con propiedad userName
          const userList = Array.isArray(data) ? data : [];
          setUsers(userList);
          if (onLoadComplete) {
            onLoadComplete();
          }
        }
      } catch (err) {
        if (isMounted) {
          console.error('Error cargando usuarios:', err);
          setError(err.message);
          // Reintentar después de 2 segundos
          setTimeout(() => {
            if (isMounted) {
              fetchUsers();
            }
          }, 2000);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUsers();
    
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) return <div className="user-list loading">Cargando usuarios...</div>;
  if (error) return <div className="user-list error">Error: {error}</div>;

  return (
    <div className="user-list">
      <h2>Usuarios</h2>
      
      {selectedUserName && (
        <button 
          className="view-all-btn"
          onClick={() => onUserSelect(null)}
        >
          ← Ver todos los tweets
        </button>
      )}
      
      <ul className="user-list-items">
        {users.map((user, index) => (
          <li
            key={user.userName || index}
            className={`user-item ${selectedUserName === user.userName ? 'selected' : ''}`}
            onClick={() => onUserSelect(user.userName)}
          >
            @{user.userName}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
