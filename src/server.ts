import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { json } from "node:stream/consumers";

const app: Application = express();
const port = 3000;

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Hello Duniar vai lok",
    author: "AMi nije",
  });
});

app.post("/", (req: Request, res: Response) => {
  console.log(req.body);
});

app.listen(port, () => {
  console.log(`Server is running port ${port}`);
});
