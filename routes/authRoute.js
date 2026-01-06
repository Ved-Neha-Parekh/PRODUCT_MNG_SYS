import { Router } from "express";
import { getLogin, getRegister, logout, postLogin, postRegister } from "../controllers/authController.js";

const authRouter = Router();

authRouter.get("/register",getRegister);
authRouter.post("/register",postRegister);

authRouter.get("/login",getLogin);
authRouter.post("/login",postLogin);

authRouter.get('/logout', logout);

export default authRouter;