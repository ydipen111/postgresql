import bcrypt from "bcrypt";
import pool from "../config/poo.js";
import jwt from "jsonwebtoken";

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

export const llogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });

    }
    const userQuery = await pool.query("SELECT * FROM createuser WHERE email=$1", [email]);

    if (userQuery.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    const user = userQuery.rows[0];

    // compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid password" });

    }

    // generate JWT TOKEN (optional)
    const jswtoekn = jwt.sign(
      {
        userId: user.id,
        email: user.email,
      },
      "HELLOSECRETKEY",
      { expiresIn: "1h" }
    );
    res.status(200).json({
      message: "Login successful",
      token: jswtoekn,
      user: { id: user.id, name: user.name, email: user.email, number: user.number }
    });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ error: "Internal server error" });

  }

}