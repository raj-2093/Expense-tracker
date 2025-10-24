import { Router } from "express";
import { loginHandler, logoutHandler, refreshAccessToken, registerHandler } from "../controllers/user.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(registerHandler);
router.route("/login").post(loginHandler);
router.route("/logout").post(verifyJWT, logoutHandler);
router.route("/refresh-access-token").post(refreshAccessToken);

export default router;