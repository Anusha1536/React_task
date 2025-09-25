import React, { useEffect, useState, useRef } from "react";
import SearchBar from "./components/SearchBar";
import FeaturesMenu from "./components/FeaturesMenu";
import Table from "./components/Table";
import Pagination from "./components/Pagination";

// Helper to export CSV
function exportToCSV(rows, filename = "export.csv") {
  if (!rows.length) return;
  const header = Object.keys(rows[0]);
  const csv = [header.join(",")].concat(
    rows.map(row => header.map(field => `"${(row[field] ?? "").toString().replace(/"/g, '""')}"`).join(","))
  ).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// Dummy export for PDF/Excel (real export would need a library)
function exportDummy(rows, type) {
  alert(`Exporting ${rows.length} rows as ${type.toUpperCase()} (demo only, implement with a library for real export).`);
}

const DataTable = () => {
  // State
  const [users, setUsers] = useState([]);
  const [originalUsers, setOriginalUsers] = useState([]);
  const [search, setSearch] = useState(""); 
  const [sortKey, setSortKey] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All"); 
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [paginationEnabled, setPaginationEnabled] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [rowSelectionEnabled, setRowSelectionEnabled] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  // Required for dropdown functionality
  const [dropdownOpen, setDropdownOpen] = useState({ name: false, email: false });

  // Fetch users and add random status
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        // Only use the first 15 users from the API
        const usersWithStatus = data.map((user) => {
          let firstName = user.name.split(" ")[0].toLowerCase();
          // Remove titles like Mr., Mrs., Ms., Dr.
          if (["mr.", "mrs.", "ms.", "dr."].includes(firstName)) {
            firstName = user.name.split(" ")[1]?.toLowerCase() || firstName;
          }
          return {
            ...user,
            email: `${firstName}@gmail.com`,
            status: Math.random() > 0.5 ? "Active" : "Inactive",
          };
        });
        setUsers(usersWithStatus);
        setOriginalUsers(usersWithStatus);
      });
  }, []);


  // References for dropdowns
  const nameDropdownRef = useRef(null);
  const emailDropdownRef = useRef(null);

  // Handle dropdown open/close
  const handleDropdown = (key) => {
    setDropdownOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownOpen.name && nameDropdownRef.current && !nameDropdownRef.current.contains(event.target)) {
        setDropdownOpen((prev) => ({ ...prev, name: false }));
      }
      if (dropdownOpen.email && emailDropdownRef.current && !emailDropdownRef.current.contains(event.target)) {
        setDropdownOpen((prev) => ({ ...prev, email: false }));
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  // Helper to shuffle array (keeping for future use)
  function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Track original order for 'None'
  useEffect(() => {
    setOriginalUsers(users);
  }, [users]);

  // Only one sortKey/sortOrder for both dropdowns
  // sortKey: 'name' | 'email' | null
  // sortOrder: 'asc' | 'desc' | null

  // Compute sorted users
  let processedUsers = [...users];
  if (!sortKey || !sortOrder) {
    // Show original order (IDs 1-10)
    processedUsers = originalUsers.length ? [...originalUsers] : [...users];
  } else {
    processedUsers.sort((a, b) => {
      const valA = a[sortKey].toLowerCase();
      const valB = b[sortKey].toLowerCase();
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }

  // Filter, search, and sort users
  let filteredUsers = processedUsers
    .filter((user) => {
      // Status filter
      if (statusFilter === "All") return true;
      return user.status === statusFilter;
    })
    .filter((user) => {
      // Search filter (name or email)
      const searchLower = search.toLowerCase();
      return (
        user.name.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower)
      );
    });

  // Pagination logic
  const totalPages = paginationEnabled ? Math.ceil(filteredUsers.length / rowsPerPage) : 1;
  const paginatedUsers = paginationEnabled
    ? filteredUsers.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
    : filteredUsers;

  // Handler for deleting a user
  function handleDeleteUser(id) {
    setUsers(prev => prev.filter(u => u.id !== id));
  }

  // Handler for toggling status
  function handleToggleStatus(id) {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u));
  }

  // Handler for edit
  function handleEditUser(user) {
    console.log('Edit user:', user);
  }

  return (
    <div style={{ width: "100%" }}>
      {/* Centered title at the top */}
      <div style={{ width: "100%", display: "flex", justifyContent: "center", marginTop: 16, marginBottom: 16 }}>
        <span style={{ fontWeight: 700, fontSize: "2rem", color: "#fff" }}>User Data Table</span>
      </div>
      {/* Row: Features button (left) and search bar (right, aligned with table) */}
  <div className="features-search-row" style={{ display: "flex", flexDirection: "row", alignItems: "center", marginBottom: 20, gap: 24 }}>
        <FeaturesMenu
          featuresOpen={featuresOpen}
          setFeaturesOpen={setFeaturesOpen}
          sortOrder={sortOrder}
          setSortKey={setSortKey}
          setSortOrder={setSortOrder}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          paginationEnabled={paginationEnabled}
          setPaginationEnabled={setPaginationEnabled}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={setRowsPerPage}
          rowSelectionEnabled={rowSelectionEnabled}
          setRowSelectionEnabled={setRowSelectionEnabled}
          setSelectedRows={setSelectedRows}
          exportOpen={exportOpen}
          setExportOpen={setExportOpen}
          exportToCSV={exportToCSV}
          exportDummy={exportDummy}
          paginatedUsers={paginatedUsers}
          selectedRows={selectedRows}
          setCurrentPage={setCurrentPage}
        />
        <SearchBar 
          search={search}
          setSearch={setSearch}
        />
      </div>
      {/* Table below, shifted right to avoid overlap */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", marginLeft: 260 }}>
        <Table
          paginatedUsers={paginatedUsers}
          rowSelectionEnabled={rowSelectionEnabled}
          selectedRows={selectedRows}
          setSelectedRows={setSelectedRows}
          handleEditUser={handleEditUser}
          handleDeleteUser={handleDeleteUser}
          handleToggleStatus={handleToggleStatus}
        />
        <Pagination
          paginationEnabled={paginationEnabled}
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default DataTable;