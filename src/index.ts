import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
const app: Express = express();
app.use(express.json());
app.use(cors())
const port = process.env.PORT || 8000;
import "./discord/index";
import "./scheduler/price";
app.get("/", async(_req: Request, res: Response)=>{
    return res.send("Legends up!!");
})
import { preMarketRoutes } from "./routes/premarket/base.routes";
app.use("/pre", preMarketRoutes);
app.use("*", async(_req: Request, res: Response)=>{
    res.send("Are you Lost?")
})
app.listen(port, ()=>{
    console.log(`[server]: Server is running at http://localhost:${port}`);
})