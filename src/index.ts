import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
import "./discord/index"
import discordEmbed from "./discord/embed";
import { UserResolvable } from "discord.js";
const app: Express = express();
app.use(express.json());
app.use(cors())
const port = process.env.PORT || 8000;
import "./scheduler/price";
import "./database/mongo";
app.get("/", async(_req: Request, res: Response)=>{
    return res.send("Legends up!!");
})
import { CommonRoutes } from "./routes/common.routes";
app.use("/app", CommonRoutes);

import { preMarketRoutes } from "./routes/premarket/base.routes";
app.use("/pre", preMarketRoutes);

app.post("/notify/:id", async(req: Request, res: Response)=>{
    try{
        const id: UserResolvable = req.params.id;
        const request = req.body;
        const embed = discordEmbed.createEmbedMessage(request.title, request.url, request.description, request.fields);
        const embedRes = await discordEmbed.sendEmbedMessage(id, embed);
        if(!embedRes.status){
            throw new Error(embedRes.message)
        }
        return res.json({ status: 200, message: embedRes.message })
    }catch(err: any){
        return res.json({ status: 500, error: err.message })
    }
})
app.use("*", async(_req: Request, res: Response)=>{
    res.send("Are you Lost?")
})
app.listen(port, ()=>{
    console.log(`[server]: Server is running at http://localhost:${port}`);
})