import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";
import { usersTable } from "./db/schema/users";
import { db } from "./db/index";
import { eq } from 'drizzle-orm'
import { userRouters } from "./modules/user/user.routes";
import { globalErrorHandler } from "./errors/globalErrorHandler";

export const app = express();

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", userRouters)

//Not Found Middleware
app.use((_req: Request, res: Response) =>{
	res.status(404).json({
		message: "Route not found"
	})
})

// global error Handling Middleware
app.use(globalErrorHandler)
