import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { json } from "node:stream/consumers";
import { Pool } from "pg";

const app: Application = express();
const port = 3000;

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded());

const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_9GoWpmfQ1DhL@ep-calm-union-br8fzzg5.c-6.ap-southeast-1.aws.neon.tech/neondb?sslmode=false&channel_binding=require",
});
console.log(pool);

const dbTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS myUsers (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255),
      email VARCHAR(255) UNIQUE NOT NULL,
      age INT,
      password VARCHAR(255) NOT NULL,
      is_active BOOLEAN DEFAULT TRUE ,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
      )
      `);
    console.log("Database connected successfully");
  } catch (error) {
    console.log(error);
  }
};
dbTable();

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Hello Duniar vai lok",
    author: "AMi nije",
  });
});

app.post("/", (req: Request, res: Response) => {
  const { name, age, password } = req.body;
  res.status(200).json({
    success: true,
    message: "Hello Duniar vai lok",
    data: { name, age },
  });
});

app.listen(port, () => {
  console.log(`Server is running port ${port}`);
});
