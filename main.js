import { Client } from 'pg';
import express from 'express';
import router from './routes/ListingRoutes.js';

const app = express();
app.use(express.json());

const con = new Client({
  host: 'localhost',
  user: 'postgres',
  port: 5432,
  password: 'Postgresql',
  database: 'KP'
})
// console.log(con);

con.connect().then(() => {
  console.log('Connected to the database successfully.');
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');

})

app.post('/api/users', async (req, res) => {
  const { name, number } = req.body;
  const inQuery = 'INSERT INTO userlogin (name, number) VALUES ($1, $2)  ';
  con.query(inQuery, [name, number], (err, result) => {
    if (err) {
      console.error('Error inserting user:', err.message);
      res.status(500).json({ error: 'Internal server error' });
    } else {
      console.log('User inserted successfully');
      res.send("posted successfully");


    }
  });
})

app.get('/api/fetchUsers', (req, res) => {
  const fetchUsersQuery = 'SELECT * FROM userlogin';
  con.query(fetchUsersQuery, (err, result) => {
    if (err) {
      res.send('Error fetching users:' + err.message);
    } else {
      res.json(result.rows);
    }
  })
})

app.get('/api/fetchbyId/:number', (req, res) => {
  const id = req.params.number;
  const fetchbyIdQuery = 'SELECT * FROM userlogin WHERE number=$1';
  con.query(fetchbyIdQuery, [id], (err, result) => {
    if (err) {
      res.send(err.message);
    } else {
      res.send(result.rows)
    }
  })
})

app.put('/api/update/:number', (req, res) => {
  const number = req.params.number;
  const name = req.body.name;
  const updateQuery = 'UPDATE userlogin SET name=$1 WHERE number=$2 ';
  con.query(updateQuery, [name, number], (err, result) => {
    if (err) {
      res.send(err.message);

    } else {
      res.send("updated successfully");

    }
  })
})

app.delete('/api/delete/:number', (req, res) => {
  const number = req.params.number;
  const deleteQuery = 'DELETE FROM userlogin WHERE number=$1 ';
  con.query(deleteQuery, [number], (err, result) => {
    if (err) {
      res.send(err)
    } else {
      res.send(result)
    }
  })

})

app.use('/api', router)