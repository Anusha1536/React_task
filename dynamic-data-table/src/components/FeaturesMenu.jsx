import React, { useRef, useEffect } from 'react';

const FeaturesMenu = ({
  featuresOpen,
  setFeaturesOpen,
  sortOrder,
  setSortKey,
  setSortOrder,
  statusFilter,
  setStatusFilter,
  paginationEnabled,
  setPaginationEnabled,
  rowsPerPage,
  setRowsPerPage,
  rowSelectionEnabled,
  setRowSelectionEnabled,
  setSelectedRows,
  exportOpen,
  setExportOpen,
  exportToCSV,
  exportDummy,
  paginatedUsers,
  selectedRows,
  setCurrentPage
}) => {
  const featuresRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (featuresRef.current && !featuresRef.current.contains(event.target)) {
        setFeaturesOpen(false);
        setExportOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setFeaturesOpen, setExportOpen]);

  return (
    <div ref={featuresRef} style={{ position: "relative" }}>
      <button
        style={{
          background: "#222",
          color: "#fff",
          border: "1px solid #444",
          borderRadius: 4,
          padding: "4px 10px 4px 8px",
          fontSize: 18,
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          width: 140
        }}
        onClick={() => setFeaturesOpen((open) => !open)}
      >
        <span style={{ fontSize: 22, marginRight: 6, lineHeight: 1 }}>&#9776;</span>
        <span style={{ fontWeight: 600 }}>Features</span>
      </button>
      {featuresOpen && (
        <div
          style={{
            position: "absolute",
            top: 44,
            left: 0,
            background: "#222",
            color: "#fff",
            border: "1px solid #888",
            borderRadius: 6,
            minWidth: 220,
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            zIndex: 20,
            padding: 8
          }}
        >
          {/* Sort by section */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Sort By</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div>
                <label style={{ marginRight: 8 }}>Name:</label>
                <select
                  value={sortOrder ? sortOrder : "none"}
                  onChange={e => {
                    const val = e.target.value;
                    if (val === "none") { setSortKey(null); setSortOrder(null); }
                    else { setSortKey("name"); setSortOrder(val); }
                  }}
                  style={{ padding: "2px 6px", borderRadius: 4 }}
                >
                  <option value="none">None</option>
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>
              <div>
                <label style={{ marginRight: 8 }}>Email:</label>
                <select
                  value={sortOrder ? sortOrder : "none"}
                  onChange={e => {
                    const val = e.target.value;
                    if (val === "none") { setSortKey(null); setSortOrder(null); }
                    else { setSortKey("email"); setSortOrder(val); }
                  }}
                  style={{ padding: "2px 6px", borderRadius: 4 }}
                >
                  <option value="none">None</option>
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>
            </div>
          </div>
          {/* Divider between sort and status filter */}
          <hr style={{ border: 0, borderTop: '1px solid #444', margin: '8px 0' }} />
          {/* Status filter section */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Status Filter</div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ width: '100%', padding: "6px 8px", borderRadius: 4 }}
            >
              <option value="All">All</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <hr style={{ border: 0, borderTop: '1px solid #444', margin: '8px 0' }} />
          <div style={{ marginBottom: 8 }}>
            <button
              style={{ width: "100%", padding: 8, background: paginationEnabled ? "#444" : "#222", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
              onClick={() => { setPaginationEnabled((v) => !v); setCurrentPage(1); }}
            >
              Pagination: {paginationEnabled ? `${rowsPerPage} per page` : "Off"}
            </button>
            {paginationEnabled && (
              <div style={{ marginBottom: 8, marginTop: 4 }}>
                <label style={{ marginRight: 6 }}>Rows per page:</label>
                <select value={rowsPerPage} onChange={e => { setRowsPerPage(Number(e.target.value)); setCurrentPage(1); }}>
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                </select>
              </div>
            )}
            <hr style={{ border: 0, borderTop: '1px solid #444', margin: '8px 0' }} />
            <button
              style={{ width: "100%", padding: 8, background: rowSelectionEnabled ? "#444" : "#222", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
              onClick={() => { setRowSelectionEnabled((v) => !v); setSelectedRows([]); }}
            >
              Row Selection: {rowSelectionEnabled ? "On" : "Off"}
            </button>
            <hr style={{ border: 0, borderTop: '1px solid #444', margin: '8px 0' }} />
            <div style={{ position: "relative" }}>
              <button
                style={{ width: "100%", padding: 8, background: "#222", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
                onClick={() => setExportOpen((v) => !v)}
              >
                Export
              </button>
              {exportOpen && (
                <div style={{ position: "absolute", left: 0, top: 40, background: "#222", border: "1px solid #888", borderRadius: 4, zIndex: 30, minWidth: 120 }}>
                  <button style={{ width: "100%", padding: 8, background: "#222", color: "#fff", border: "none", cursor: "pointer" }}
                    onClick={() => {
                      const exportRows = rowSelectionEnabled && selectedRows.length > 0
                        ? paginatedUsers.filter(u => selectedRows.includes(u.id))
                        : paginatedUsers;
                      exportToCSV(exportRows, "export.csv");
                      setExportOpen(false);
                      setFeaturesOpen(false);
                    }}
                  >CSV</button>
                  <hr style={{ border: 0, borderTop: '1px solid #444', margin: 0 }} />
                  <button style={{ width: "100%", padding: 8, background: "#222", color: "#fff", border: "none", cursor: "pointer" }}
                    onClick={() => {
                      const exportRows = rowSelectionEnabled && selectedRows.length > 0
                        ? paginatedUsers.filter(u => selectedRows.includes(u.id))
                        : paginatedUsers;
                      exportDummy(exportRows, "pdf");
                      setExportOpen(false);
                      setFeaturesOpen(false);
                    }}
                  >PDF</button>
                  <hr style={{ border: 0, borderTop: '1px solid #444', margin: 0 }} />
                  <button style={{ width: "100%", padding: 8, background: "#222", color: "#fff", border: "none", cursor: "pointer" }}
                    onClick={() => {
                      const exportRows = rowSelectionEnabled && selectedRows.length > 0
                        ? paginatedUsers.filter(u => selectedRows.includes(u.id))
                        : paginatedUsers;
                      exportDummy(exportRows, "excel");
                      setExportOpen(false);
                      setFeaturesOpen(false);
                    }}
                  >Excel</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeaturesMenu;