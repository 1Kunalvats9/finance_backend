import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import { authorise } from "../../middlewares/authorise";
import { UserController } from "./user.controller";

const router = Router()

const userControler: UserController = new UserController()

router.get("/", authenticate, authorise(['ADMIN']), userControler.getAllUsers)
router.get("/:id", authenticate, authorise(['ADMIN']), userControler.getUserById)
router.patch("/:id/status", authenticate, authorise(['ADMIN']), userControler.updateUserStatus)
router.patch("/:id/role", authenticate, authorise(['ADMIN']), userControler.updateUserRole)


export default router