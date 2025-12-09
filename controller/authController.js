import bcrypt from "bcrypt";
import pool from "../config/poo.js";

export const login = async (req, res) => {
  try {
    const { name, email, password, number } = req.body;

    if (!name || !email || !password || !number) {
    }

    // Check if user already exists
    const existingUser = await pool.query(
      "SELECT * FROM createUser WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({ error: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const result = await pool.query(
      "INSERT INTO createUser(name, email, password, number) VALUES($1, $2, $3, $4) RETURNING *",
      [name, email, hashedPassword, number]
    );

    res.status(201).json({
      message: "User registered successfully",
      user: result.rows[0],
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ error: "Internal server error" });
  }

};
