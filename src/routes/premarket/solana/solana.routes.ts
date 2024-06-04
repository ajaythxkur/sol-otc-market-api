import express from "express";
import configSolanaController from "../../../controllers/premarket/solana/config.solana.controller";
import tokenconfigSolanaController from "../../../controllers/premarket/solana/tokenconfig.solana.controller";
import extokenSolanaController from "../../../controllers/premarket/solana/extoken.solana.controller";
const router = express.Router();

router.get("/config", configSolanaController.getConfig);
//TOKEN CONFIG
router.get("/token-config", tokenconfigSolanaController.getTokenConfigs);
router.get("/token-config/:publicKey", tokenconfigSolanaController.getTokenConfig);
router.get("/ex-token", extokenSolanaController.getExToken);
router.get("/prices", extokenSolanaController.getPrice);
export const solanaRoutes = router;