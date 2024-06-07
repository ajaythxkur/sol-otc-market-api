import express from "express";
import configSolanaController from "../../../controllers/premarket/solana/config.solana.controller";
import tokenconfigSolanaController from "../../../controllers/premarket/solana/tokenconfig.solana.controller";
import extokenSolanaController from "../../../controllers/premarket/solana/extoken.solana.controller";
import offerSolanaController from "../../../controllers/premarket/solana/offer.solana.controller";
import orderSolanaController from "../../../controllers/premarket/solana/order.solana.controller";
const router = express.Router();

router.get("/ex-token", extokenSolanaController.getExToken);
router.get("/prices", extokenSolanaController.getPrice);
//CONFIG
router.get("/config", configSolanaController.getConfig);
//TOKEN CONFIG
router.get("/token", tokenconfigSolanaController.getTokens);
router.get("/token/:publicKey", tokenconfigSolanaController.getTokenInfo);
//OFFERS
router.get("/offers", offerSolanaController.getOffers);
//ORDERS
router.get("/orders", orderSolanaController.getOrders)
export const solanaRoutes = router;