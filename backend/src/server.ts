import express, {
  type Express,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import dotenv from "dotenv";
import cors from 'cors';

import notesRoutes from "./Routes/NotesRouter.ts";
import connectDB from "./config/db.js";

dotenv.config();

const app: Express = express();

app.use(express.json());
app.use(cors())
app.use("/api/notes", notesRoutes);
app.use(errorHandler);

let PORT = process.env.PORT || 5001;

await connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
  });
});

function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const statusCode = err.status || 500;

  return res
    .status(statusCode)
    .json({ message: err.message || "Internal Server Error" });
}
