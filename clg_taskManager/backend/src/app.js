import express from "express";
import userRoutes from "./routes/userRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import morgan from "morgan";
import notFound from "./middleware/notFound.js";
import globalErrorHandler from "./middleware/globalErrorHandler.js";
import cors from "cors";

const app = express();

app.use(cors());

app.use(express.json());
app.use(morgan("dev"));

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/tasks", taskRoutes);

// Root route for health check / basic info
app.get('/', (req, res) => {
	res.status(200).json({ message: 'Task Manager API is running' });
});

app.use(notFound);
app.use(globalErrorHandler);

export default app;