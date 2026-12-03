import { Router } from "express";
import {
	changeEmail,
	changePassword,
	confirmEmailChange,
	confirmRegistration,
	login,
	logout,
	me,
	registerUser
} from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/register", registerUser);
router.post("/register/confirm", confirmRegistration);
router.post("/login", login);
router.delete("/logout", logout);
router.get("/me", me);
router.patch("/email", requireAuth, changeEmail);
router.post("/email/confirm", requireAuth, confirmEmailChange);
router.patch("/password", requireAuth, changePassword);

export const authRoutes = router;
