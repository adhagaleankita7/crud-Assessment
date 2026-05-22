function StudentForm({ formData, handleChange, handleSubmit, editId }) {
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        value={formData.course}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="mobile"
        placeholder="Enter Mobile"
        value={formData.mobile}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="status"
        placeholder="Enter Status"
        value={formData.status}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="fees"
        placeholder="Enter Fees"
        value={formData.fees}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="joiningDate"
        value={formData.joiningDate}
        onChange={handleChange}
        required
      />

      <button type="submit">{editId ? "Update Student" : "Add Student"}</button>
    </form>
  );
}

export default StudentForm;
