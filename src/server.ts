import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { json } from "node:stream/consumers";
import { Pool, Result } from "pg";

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
      CREATE TABLE IF NOT EXISTS users (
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

app.post("/api/v1/users", async (req: Request, res: Response) => {
  const { name, email, age, password } = req.body;

  try {
    const result = await pool.query(
      `
  INSERT INTO users (name, email, age, password)
  VALUES ($1, $2, $3, $4) RETURNING *
  `,
      [name, email, age, password],
    );

    res.status(201).json({
      success: true,
      message: "User Created",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});

app.get("/api/v1/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT * FROM users
      `);
    console.log(result);

    res.status(200).json({
      succes: true,
      message: "Users retrived successfully",
      data: result?.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
});

app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `
     SELECT * FROM users 
     WHERE id=$1
      `,
      [id],
    );
    // console.log(result);
    res.status(200).json({
      success: true,
      message: "User retrived successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
});
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { name, age, password, is_active } = req.body;
    const { id } = req.params;
    const result = await pool.query(
      `
     UPDATE users SET
     name = COALESCE($1, name),
     age = COALESCE($2, age),
     password = COALESCE($3, password),
     is_Active = COALESCE($4, is_Active)
     WHERE id=$5 RETURNING *
      `,
      [name ?? null, age ?? null, password ?? null, is_active ?? null, id],
    );

    res.status(200).json({
      success: true,
      message: "User Updated successfully",
      data: result?.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      succes: false,
      message: error?.message,
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running port ${port}`);
});
