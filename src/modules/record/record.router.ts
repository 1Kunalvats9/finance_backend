import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate";
import { authorise } from "../../middlewares/authorise";
import { RecordController } from "./record.controller";


const router = Router()
const controller = new RecordController()

router.post("/", authenticate, authorise(['ADMIN']), controller.createRecord)
router.get("/", authenticate, authorise(['ADMIN', 'ANALYST', 'VIEWER']), controller.getAllRecords)
router.get("/:id", authenticate, authorise(['ADMIN', 'ANALYST', 'VIEWER']), controller.getRecordById)
router.patch("/:id", authenticate, authorise(['ADMIN']), controller.updateRecord)
router.delete("/:id", authenticate, authorise(['ADMIN']), controller.deleteRecord)

export default router 