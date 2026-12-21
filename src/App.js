import React from "react";
import "./style.css";

export default function App() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [students, setStudents] = React.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("students")) || [];
    } catch {
      return [];
    }
  });
  React.useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const [search, setSearch] = React.useState("");
  const [editingId, setEditingId] = React.useState(null);
  const formRef = React.useRef(null);
  const [rollNumber, setRollNumber] = React.useState("");
  const [department, setDepartment] = React.useState("");
  const [year, setYear] = React.useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim().length < 2) {
      alert("Name must contain at least 2 characters.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      alert("Please enter a valid email address.");
      return;
    }

    const duplicateStudent = students.some(
      (student) =>
        student.rollNumber?.trim().toLowerCase() ===
          rollNumber.trim().toLowerCase() &&
        student.department?.trim().toLowerCase() ===
          department.trim().toLowerCase() &&
        String(student.year) === String(year) &&
        student.id !== editingId
    );

    if (duplicateStudent) {
      alert(
        "A student with this roll number, department, and year already exists"
      );
      return;
    }

    if (editingId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editingId
            ? {
                ...student,
                rollNumber: rollNumber.trim(),
                name: name.trim(),
                email: email.trim(),
                department: department.trim(),
                year: year,
              }
            : student
        )
      );
    } else {
      const newStudent = {
        id: Date.now(),
        rollNumber: rollNumber.trim(),
        name: name.trim(),
        email: email.trim(),
        department: department.trim(),
        year: year,
      };

      setStudents([...students, newStudent]);
    }
    setRollNumber("");
    setName("");
    setEmail("");
    setDepartment("");
    setYear("");
    setEditingId(null);
  }

  return (
    <div> <h1>Student Management System</h1> <h2>Register Student</h2> <form ref={formRef} onSubmit={handleSubmit}> <label>Student Name</label> <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter student name" required /> <label>Email</label> <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter student email" required /> <label>Roll Number</label> <input type="text" value={rollNumber} onChange={(event) => setRollNumber(event.target.value)} placeholder="Enter student roll no" required /> <label>Department</label> <input type="text" value={department} onChange={(event) => setDepartment(event.target.value)} placeholder="Enter department" required /> <label>Year of Study</label> <select value={year} onChange={(event) => setYear(event.target.value)} required > <option value="">Select year</option> <option value="1">First Year</option> <option value="2">Second Year</option> <option value="3">Third Year</option> <option value="4">Fourth Year</option> </select> <button type="submit"> {editingId !== null ? "Update Student" : "Register Student"} </button> </form> <h2>Search Students</h2> <input type="text" placeholder="Search by name, email, roll number, or department..." value={search} onChange={(event) => setSearch(event.target.value)} /> <h2>Registered Students ({students.length})</h2> {students.filter((student) => { const query = search.trim().toLowerCase(); return ( student.name.toLowerCase().includes(query) || student.email.toLowerCase().includes(query) || (student.rollNumber || "").toLowerCase().includes(query) || (student.department || "").toLowerCase().includes(query) || String(student.year || "") .toLowerCase() .includes(query) ); }).length === 0 ? ( <p>No matching students found.</p> ) : ( students .filter((student) => { const query = search.trim().toLowerCase(); return ( student.name.toLowerCase().includes(query) || student.email.toLowerCase().includes(query) || (student.rollNumber || "").toLowerCase().includes(query) || (student.department || "").toLowerCase().includes(query) || String(student.year || "") .toLowerCase() .includes(query) ); }) .map((student) => ( <div className="student-card" key={student.id}> <h3>{student.name}</h3> <p> <strong>Roll Number:</strong> {student.rollNumber || "—"} </p> <p> <strong>Email:</strong> {student.email} </p> <p> <strong>Department:</strong> {student.department || "—"} </p> <p> <strong>Year:</strong> {student.year || "—"} </p> <button type="button" onClick={() => { setName(student.name); setEmail(student.email); setEditingId(student.id); setRollNumber(student.rollNumber || ""); setDepartment(student.department || ""); setYear(student.year || ""); setEditingId(student.id); window.scrollTo({ top: 0, behavior: "smooth", }); }} > Edit </button> <button type="button" onClick={() => { if (window.confirm("Delete this student?")) { setStudents(students.filter((s) => s.id !== student.id)); if (editingId === student.id) { setName(""); setEmail(""); setRollNumber(""); setDepartment(""); setYear(""); setEditingId(null); } } }} > Delete </button> </div> )) )} </div>
  );
}
