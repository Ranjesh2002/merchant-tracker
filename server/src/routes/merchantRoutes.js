import { Router } from "express";
import * as merchant from "../controllers/merchantController.js";
import * as payment from "../controllers/paymentController.js";

const router = Router();
router.route("/").get(merchant.list).post(merchant.create);
router.route("/:id").get(merchant.getOne).put(merchant.update).delete(merchant.remove);

router.route("/:id/payments").get(payment.list).post(payment.create);
router.get("/:id/score", payment.score);

export default router;
