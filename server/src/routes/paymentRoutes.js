import { Router } from "express";
import * as payment from "../controllers/paymentController.js";

const router = Router();
router.route("/:id").put(payment.update).delete(payment.remove);

export default router;
