import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3001;

import studentRoute from "./routes/studentRoute.js";
import { sql } from "./config/db.js";

app.use("/api/student", studentRoute);

async function initDB() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS students (
        id SERIAL PRIMARY KEY,
        member_name TEXT NOT NULL,
        email TEXT UNIQUE,
        age INT
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS marks (
        id SERIAL PRIMARY KEY,
        student_id INT REFERENCES students(id) ON DELETE CASCADE,
        subject TEXT NOT NULL,
        score INT NOT NULL
      )
    `;

    console.log("Database initialized successfully");
  } catch (err) {
    console.log("DB Init Error", err);
  }
}

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on " + PORT);
  });
});
