import express from "express";
import networksController from "../controllers/common/networks.controller";
import userController from "../controllers/common/user.controller";
const router = express.Router();

router.get("/networks", networksController.getNetworks);
router.get("/user/:address", userController.getOrSetUser);
router.post("/discord/:address", userController.addDiscord);
router.delete("/remove-discord/:id", userController.removeDiscord);
export const CommonRoutes = router;