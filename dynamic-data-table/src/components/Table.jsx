import React from 'react';

const Table = ({ 
  paginatedUsers, 
  rowSelectionEnabled, 
  selectedRows, 
  setSelectedRows,
  handleEditUser,
  handleDeleteUser,
  handleToggleStatus
}) => {
  return (
    <div className="responsive-table-container">
      <table className="responsive-table" border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            {rowSelectionEnabled && <th>Select</th>}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedUsers.length === 0 ? (
            <tr>
              <td colSpan={rowSelectionEnabled ? 6 : 5} align="center">
                No users found.
              </td>
            </tr>
          ) : (
            paginatedUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span style={{ color: user.status === 'Active' ? '#4caf50' : '#e57373', fontWeight: 600 }}>{user.status}</span>
                </td>
                {rowSelectionEnabled && (
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(user.id)}
                      onChange={e => {
                        if (e.target.checked) {
                          setSelectedRows(prev => [...prev, user.id]);
                        } else {
                          setSelectedRows(prev => prev.filter(id => id !== user.id));
                        }
                      }}
                    />
                  </td>
                )}
                <td>
                  <button 
                    onClick={() => handleEditUser(user)} 
                    style={{ marginRight: 8, padding: '2px 8px', borderRadius: 4, border: '1px solid #888', background: '#222', color: '#fff', cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteUser(user.id)} 
                    style={{ marginRight: 8, padding: '2px 8px', borderRadius: 4, border: '1px solid #888', background: '#222', color: '#fff', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                  <button 
                    onClick={() => handleToggleStatus(user.id)} 
                    style={{ padding: '2px 8px', borderRadius: 4, border: '1px solid #888', background: '#222', color: user.status === 'Active' ? '#4caf50' : '#e57373', cursor: 'pointer' }}
                  >
                    Toggle Status
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;