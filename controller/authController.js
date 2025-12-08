import { Pool } from "pg";
import client from "../config/poo.js";


export const login = async (req, res) => {
  try {
    const { name, email, password, number } = req.body;

    if (!name || !email || !password || !number) {
      return res.status(400).json({ error: 'All fields are required' });

      console.log(existingUserQuery)

      if (existingUserQuery.rows.length > 0) {
        return res.status(409).json({ error: 'User already exists' });

        // hash the password before storing (omitted for brevity)
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await Pool.query('Insert INTO createUser(name, email, password, number) VALUES($1,$1,$3,$4) RETURNING *', [name, email, hashedPassword, number]);

        res.status(201).json({ message: 'User registered successfully', user: result.rows[0] });

      } else {

      }


    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });

  }

};
