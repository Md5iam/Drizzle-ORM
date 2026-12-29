import * as userController from "./user.controller"
import { Router } from "express"

export const userRouters = Router()

userRouters.post("/", userController.createUser)
userRouters.get("/", userController.getAllUsers)
userRouters.get("/:id", userController.getUserById);
userRouters.patch("/:id", userController.updateUser);
userRouters.delete("/:id", userController.deleteUser);