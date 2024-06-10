import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
import "./discord/index"
import discordEmbed from "./discord/embed";
import { TextChannel, UserResolvable } from "discord.js";
const app: Express = express();
app.use(express.json());
app.use(cors())
const port = process.env.PORT || 8000;
import "./scheduler/price";
import "./database/mongo";
app.get("/", async(_req: Request, res: Response)=>{
    return res.send("Legends up!!");
})
import { preMarketRoutes } from "./routes/premarket/base.routes";
import { client } from "./discord/index";
app.use("/pre", preMarketRoutes);

app.post("/notify", async(req: Request, res: Response)=>{
    try{

        const tradingChannelId = "1083462079182295130";
        const request = req.body;
        const channel = client.channels.cache.get(tradingChannelId) as TextChannel;
        if (channel) {
            channel.send({ embeds: [request] });
        } else {
            console.log(`Channel not found: ${tradingChannelId}`);
        }
        return res.json({ status: 200, message: "Embed sent" })
    }catch(err: any){
        return res.json({ status: 500, error: err.message })
    }
})
app.post("/notify-user/:id", async(req: Request, res: Response)=>{
    try{
        const id: UserResolvable = req.params.id;
        const request = req.body;
        const embedRes = await discordEmbed.sendEmbedMessage(id, request);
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