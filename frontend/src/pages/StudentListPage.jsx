import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

function StudentListPage() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const limit = 5;
  const baseURL = "http://localhost:3001/api/student";

  const getStudents = async () => {
    const res = await axios.get(`${baseURL}/?page=${page}&limit=${limit}`);
    setStudents(res.data.students);
  };

  useEffect(() => {
    getStudents();
  }, [page]);

  const deleteStudent = async (id) => {

    const result = await Swal.fire({
      title: "Are you Sure?",
      text: "This will permanently delete the student from the database",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    });

    if (!result.isConfirmed) {
      return;
    }

    await axios.delete(`${baseURL}/${id}`);
    Swal.fire("Deleted!", "Student Removed Successfully.", "success");
    getStudents();
  };

  const filtered = students.filter((s) =>
    s.member_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-xl font-bold mb-3">All Members</h2>

      <div className="flex justify-between mb-3">
        <input
          className="border px-3 py-1 w-60"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={() => navigate("/student")}
          className="bg-green-500 text-white px-4 py-1"
        >
          Add New Member
        </button>
      </div>

      <table className="w-full bg-white border text-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Member Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Age</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((s) => (
            <tr key={s.id}>
              <td className="border p-2 text-center">{s.id}</td>
              <td className="border p-2">{s.member_name}</td>
              <td className="border p-2">{s.email}</td>
              <td className="border p-2 text-center">{s.age}</td>
              <td className="border p-2 text-center space-x-2">
                <button
                  onClick={() => navigate(`/student/${s.id}`)}
                  className="text-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(s.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end mt-4 space-x-2">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="border px-3 py-1 disabled:opacity-40"
        >
          Previous
        </button>

        <span className="px-2 py-1 border">Page {page}</span>

        <button
          onClick={() => setPage((p) => p + 1)}
          className="border px-3 py-1"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default StudentListPage;
