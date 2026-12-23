import { Router } from "express";
import * as merchant from "../controllers/merchantController.js";

const router = Router();
router.route("/").get(merchant.list).post(merchant.create);
router.route("/:id").get(merchant.getOne).put(merchant.update).delete(merchant.remove);

export default router;
