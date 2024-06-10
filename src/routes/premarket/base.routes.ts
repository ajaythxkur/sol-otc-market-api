import express, { Express } from "express";
const app: Express = express();

import { solanaRoutes } from "./solana/solana.routes";
app.use("/Solana", solanaRoutes);

export const preMarketRoutes = app;