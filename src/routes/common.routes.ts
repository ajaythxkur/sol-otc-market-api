import express from "express";
import networksController from "../controllers/common/networks.controller";
const router = express.Router();

router.get("/networks", networksController.getNetworks);

export const CommonRoutes = router;