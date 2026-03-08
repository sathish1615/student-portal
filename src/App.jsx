import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import { 
  Trash2, Edit, Download, Plus, Loader2, Search, 
  UserPlus, GraduationCap, ChevronUp, ChevronDown 
} from 'lucide-react';

const App = () => {
  // FIX: Initialize state DIRECTLY from localStorage to prevent data loss on refresh
  const [students, setStudents] = useState(() => {
    const savedData = localStorage.getItem('students_data');
    if (savedData) {
      return JSON.parse(savedData);
    }
    // Default data if no storage exists
    return [
      { id: 1, name: "John Doe", email: "john@example.com", age: "20" },
      { id: 2, name: "Jane Smith", email: "jane@example.com", age: "22" }
    ];
  });

  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', age: '' });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  // SAVE data whenever the students array changes
  useEffect(() => {
    localStorage.setItem('students_data', JSON.stringify(students));
  }, [students]);

  // Loading Simulation
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // CRUD: Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.age) return alert("All fields are required!");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return alert("Please enter a valid email!");

    if (editingId) {
      setStudents(students.map(s => s.id === editingId ? { ...formData, id: editingId } : s));
      setEditingId(null);
    } else {
      setStudents([...students, { ...formData, id: Date.now() }]);
    }
    setFormData({ name: '', email: '', age: '' });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  // Sorting Logic
  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === 'asc' ? <ChevronUp size={14}/> : <ChevronDown size={14}/>;
  };

  // Filter & Sort Logic
  const filteredStudents = students
    .filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const valA = a[sortConfig.key].toString().toLowerCase();
      const valB = b[sortConfig.key].toString().toLowerCase();
      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

  // Excel Export
  const exportToExcel = (exportType = 'filtered') => {
    const dataToExport = exportType === 'filtered' ? filteredStudents : students;
    if (dataToExport.length === 0) return alert("No data to export!");
    
    const excelData = dataToExport.map(({ name, email, age }) => ({
      "Student Name": name,
      "Email Address": email,
      "Age": age
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, exportType === 'filtered' ? "Filtered_Students.xlsx" : "Full_Database.xlsx");
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="animate-spin text-indigo-600" size={48} />
        <p className="text-slate-500 font-semibold">Loading Secure Database...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-6 px-4 md:py-10 md:px-8 text-slate-900 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-100">
                <GraduationCap size={32} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-800">Student Portal</h1>
              <p className="text-slate-400 text-sm font-medium">Data Persistent Management</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => exportToExcel('filtered')} className="flex items-center gap-2 px-4 py-3 bg-white border-2 border-slate-200 hover:border-indigo-600 hover:text-indigo-600 rounded-xl transition-all font-bold text-slate-600 shadow-sm text-xs md:text-sm">
              <Download size={16}/> Export Filtered ({filteredStudents.length})
            </button>
            <button onClick={() => exportToExcel('full')} className="flex items-center gap-2 px-4 py-3 bg-slate-800 text-white hover:bg-slate-900 rounded-xl transition-all font-bold shadow-lg text-xs md:text-sm">
              <Download size={16}/> Export All ({students.length})
            </button>
          </div>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-6 flex items-center gap-2">
            <UserPlus size={16}/> {editingId ? 'Modify Record' : 'Enroll New Student'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 ml-1">FULL NAME</label>
                <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 ml-1">EMAIL ADDRESS</label>
                <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 ml-1">AGE</label>
                <input type="text" inputMode="numeric" placeholder="20" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value.replace(/[^0-9]/g, '')})} />
            </div>
            <div className="flex items-end">
                <button type="submit" className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-white transition-all shadow-lg ${editingId ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
                {editingId ? <><Edit size={18}/> Update</> : <><Plus size={18}/> Add Student</>}
                </button>
            </div>
          </form>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
            <Search className="text-slate-400" size={20}/>
            <input type="text" placeholder="Search by name or email..." className="bg-transparent border-none outline-none w-full text-slate-600 placeholder:text-slate-400 font-semibold" onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="text-slate-400 text-xs border-b border-slate-100 bg-slate-50/30">
                  <th onClick={() => requestSort('name')} className="px-8 py-4 font-bold uppercase tracking-wider cursor-pointer hover:text-indigo-600 transition-colors">
                    <div className="flex items-center gap-2">Student Profile {getSortIcon('name')}</div>
                  </th>
                  <th onClick={() => requestSort('email')} className="px-8 py-4 font-bold uppercase tracking-wider cursor-pointer hover:text-indigo-600 transition-colors">
                    <div className="flex items-center gap-2">Email Address {getSortIcon('email')}</div>
                  </th>
                  <th onClick={() => requestSort('age')} className="px-8 py-4 font-bold uppercase tracking-wider cursor-pointer hover:text-indigo-600 transition-colors text-center">
                    <div className="flex items-center justify-center gap-2">Age {getSortIcon('age')}</div>
                  </th>
                  <th className="px-8 py-4 font-bold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map(student => (
                    <tr key={student.id} className="hover:bg-indigo-50/20 transition-colors group">
                      <td className="px-8 py-5 font-bold text-slate-700">{student.name}</td>
                      <td className="px-8 py-5 text-slate-500 font-medium">{student.email}</td>
                      <td className="px-8 py-5 text-center">
                        <span className="bg-indigo-50 px-3 py-1 rounded-lg text-xs font-bold text-indigo-600">{student.age}</span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => { setEditingId(student.id); setFormData(student); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors"><Edit size={18}/></button>
                          <button onClick={() => handleDelete(student.id)} className="p-2 text-rose-500 hover:bg-rose-100 rounded-lg transition-colors"><Trash2 size={18}/></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="4" className="px-8 py-20 text-center text-slate-400 font-medium">No records found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
