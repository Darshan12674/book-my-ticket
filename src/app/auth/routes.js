import { Router } from "express";
import { AuthenticationController } from "./controller.js";

const router = Router()
const authenticationController = new AuthenticationController()

router.post('/register', authenticationController.handleRegister.bind(authenticationController))

 router.post('/login', authenticationController.handleLogin.bind(authenticationController))

export default router