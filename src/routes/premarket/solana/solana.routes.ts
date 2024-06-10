import express from "express";
import extokenSolanaController from "../../../controllers/premarket/solana/extoken.solana.controller";
const router = express.Router();
router.get("/ex-token-with-prices", extokenSolanaController.getExTokenWithPrice);
export const solanaRoutes = router;