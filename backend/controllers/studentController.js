import { sql } from "../config/db.js";

export async function getStudents(req, res) {

    try{
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const offset = (page - 1) * limit;

    const students = await sql`
      SELECT * FROM students
      ORDER BY id DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    const [{ count }] = await sql`
      SELECT COUNT(*) FROM students
    `;

    res.json({
      success: true,
      students,
      page,
      totalPages: Math.ceil(count / limit),
    });

    } catch(error) {
        console.log("Error in getStudentsController", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

export async function getStudent(req, res) {
     try {
    const { id } = req.params;

    const [student] = await sql`
      SELECT * FROM students WHERE id=${id}
    `;

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const marks = await sql`
      SELECT subject, score FROM marks WHERE student_id=${id}
    `;

    res.json({
      success: true,
      student,
      marks
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }

}

export async function createStudent(req, res) {
     try {
    const { member_name, email, age, marks = [] } = req.body;

    const [student] = await sql`
      INSERT INTO students (member_name, email, age)
      VALUES (${member_name}, ${email}, ${age})
      RETURNING *
    `;

    for (let m of marks) {
      await sql`
        INSERT INTO marks (student_id, subject, score)
        VALUES (${student.id}, ${m.subject}, ${m.score})
      `;
    }

    res.status(201).json({ success: true, student });

  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
}

export async function updateStudent(req, res) {
    try {
    const { id } = req.params;
    const { member_name, email, age, marks = [] } = req.body;

    await sql`
      UPDATE students
      SET member_name=${member_name},
          email=${email},
          age=${age}
      WHERE id=${id}
    `;

    await sql`
      DELETE FROM marks WHERE student_id=${id}
    `;

    for (let m of marks) {
      await sql`
        INSERT INTO marks (student_id, subject, score)
        VALUES (${id}, ${m.subject}, ${m.score})
      `;
    }

    res.json({ success: true, message: "Student updated" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
}

export async function deleteStudent(req, res) {
     try {
    const { id } = req.params;

    const result = await sql`DELETE FROM students WHERE id=${id}  RETURNING id;`;

    if(result.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ success: true, message: "Student deleted" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
}
