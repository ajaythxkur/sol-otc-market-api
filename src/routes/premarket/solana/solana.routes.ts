import express from "express";
import configSolanaController from "../../../controllers/premarket/solana/config.solana.controller";
import tokenconfigSolanaController from "../../../controllers/premarket/solana/tokenconfig.solana.controller";
import extokenSolanaController from "../../../controllers/premarket/solana/extoken.solana.controller";
import offerSolanaController from "../../../controllers/premarket/solana/offer.solana.controller";
import orderSolanaController from "../../../controllers/premarket/solana/order.solana.controller";
const router = express.Router();

router.get("/ex-token", extokenSolanaController.getExToken);
router.get("/ex-prices", extokenSolanaController.getExTokenWithPrice);
//CONFIG
router.get("/config", configSolanaController.getConfig);
//TOKEN CONFIG
router.get("/token", tokenconfigSolanaController.getTokens);
router.get("/token/:publicKey", tokenconfigSolanaController.getTokenInfo);
//OFFERS
router.get("/offers", offerSolanaController.getOffers);
//ORDERS
router.get("/orders", orderSolanaController.getOrders)

router.get("/asset-info/:authority", orderSolanaController.getUserAssetInfo);
router.get("/assets/:authority", orderSolanaController.getAssets);
router.get("/history/:authority", orderSolanaController.getUserOrders);
export const solanaRoutes = router;