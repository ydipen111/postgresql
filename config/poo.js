import { Client } from "pg";

const client = new Client({
  host: 'localhost',
  user: 'postgres',
  port: 5432,
  password: 'Postgresql',
  database: 'KP'
})
await client.connect();

export default client;