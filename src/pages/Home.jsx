import { useEffect, useState } from "react";
import axios from "axios";
import StudentForm from "../components/StudentForm";

function Home() {
  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    mobile: "",
    status: "",
    fees: "",
    joiningDate: "",
  });

  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");

  // FETCH DATA
  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://localhost:3000/students");

      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD + UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`http://localhost:3000/students/${editId}`, formData);

        alert("Student Updated");
      } else {
        await axios.post("http://localhost:3000/students", formData);

        alert("Student Added");
      }

      setFormData({
        name: "",
        email: "",
        course: "",
        mobile: "",
        status: "",
        fees: "",
        joiningDate: "",
      });

      setEditId(null);

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/students/${id}`);

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // EDIT
  const handleEdit = (student) => {
    setFormData(student);
    setEditId(student.id);
  };

  // SEARCH
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()),
  );

  // ACTIVE STUDENTS
  const activeStudents = students.filter(
    (student) => student.status === "Active",
  ).length;

  // TOTAL FEES
  const totalFees = students
    .filter((student) => student.status === "Active")
    .reduce((total, student) => total + Number(student.fees), 0);

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <input
        type="text"
        placeholder="Search Student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="top-box">
        <div className="card">
          <h2>Total Students</h2>
          <p>{students.length}</p>
        </div>

        <div className="card">
          <h2>Active Students</h2>
          <p>{activeStudents}</p>
        </div>

        <div className="card">
          <h2>Total Fees</h2>
          <p>₹ {totalFees}</p>
        </div>
      </div>

      <StudentForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        editId={editId}
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Mobile</th>
            <th>Status</th>
            <th>Fees</th>
            <th>Joining Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.mobile}</td>

              <td
                style={{
                  color: student.status === "Inactive" ? "red" : "lightgreen",
                  fontWeight: "bold",
                }}
              >
                {student.status}
              </td>

              <td>₹ {student.fees}</td>
              <td>{student.joiningDate}</td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(student)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
