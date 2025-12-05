import axios from "axios";
import { React, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

function StudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const baseURL = "http://localhost:3001/api/student";

  const [form, setForm] = useState({
    member_name: "",
    email: "",
    age: "",
    marks: [{ subject: "", score: "" }],
  });

  useEffect(() => {
    if (!isEdit) return;

    const getStudent = async () => {
      const res = await axios.get(`${baseURL}/${id}`);

      setForm({
        member_name: res.data.student.member_name,
        email: res.data.student.email,
        age: res.data.student.age,
        marks: res.data.marks?.length
          ? res.data.marks
          : [{ subject: "", score: "" }],
      });
    };

    getStudent();
  }, [id]);

  const updateMark = (index, field, value) => {
    const temp = [...form.marks];
    temp[index][field] = value;
    setForm({ ...form, marks: temp });
  };

  const addMark = () => {
    setForm({
      ...form,
      marks: [...form.marks, { subject: "", score: "" }],
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (isEdit) {
      await axios.put(`${baseURL}/${id}`, form);
      Swal.fire("Updated!", "Student Updated Successfully.", "success");
    } else {
      Swal.fire("Added!", "Student Added Successfully.", "success");
      await axios.post(`${baseURL}/`, form);
    }

    navigate("/");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex justify-center">
      <div className="bg-white p-6 w-[450px] shadow">
        <h2 className="text-xl font-bold mb-4">
          {isEdit ? "Edit Member" : "Add Member"}
        </h2>

        <form onSubmit={submit} className="space-y-3">
          <input
            className="border px-3 py-2 w-full"
            placeholder="Member Name"
            value={form.member_name}
            onChange={(e) => setForm({ ...form, member_name: e.target.value })}
            required
          />

          <input
            className="border px-3 py-2 w-full"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            className="border px-3 py-2 w-full"
            placeholder="Age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />

          <div className="border p-3">
            <h4 className="font-semibold mb-2">Marks</h4>

            {form.marks.map((m, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  className="border px-2 py-1 flex-1"
                  placeholder="Subject"
                  value={m.subject}
                  onChange={(e) => updateMark(i, "subject", e.target.value)}
                />

                <input
                  className="border px-2 py-1 w-24"
                  placeholder="Score"
                  value={m.score}
                  onChange={(e) => updateMark(i, "score", e.target.value)}
                />
              </div>
            ))}

            <button
              type="button"
              onClick={addMark}
              className="text-blue-600 text-sm"
            >
              + Add Subject
            </button>
          </div>

          <div className="flex gap-3">
            <button type="submit" className="bg-green-500 text-white px-4 py-1">
              {isEdit ? "Update" : "Submit"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="border px-4 py-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentPage;
