import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import { authorise } from "../../middlewares/authorise";
import { DashboardController } from "./dashboard.controller";

const router = Router() 
const controller = new DashboardController();


router.get("/summary", authenticate, authorise(['ADMIN', 'ANALYST']), controller.getSummary)
router.get("/trends", authenticate, authorise(['ADMIN', 'ANALYST']), controller.getTrends)


export default router 