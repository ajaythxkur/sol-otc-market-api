import { Request, Response } from "express";
import { NATIVE_MINT } from "@solana/spl-token"
import { cache } from "../../../scheduler/price";
export const getMints = () => {
    const LOCAL = [
        {
            name: "SOLANA",
            symbol: "SOL",
            mint: NATIVE_MINT.toBase58(),
            image: "https://i.postimg.cc/CLsCQmtW/solana-Logo-Mark.png"
        },
    ]
    const DEVNET = [
        {
            name: "SOLANA",
            symbol: "SOL",
            mint: NATIVE_MINT.toBase58(),
            image: "https://i.postimg.cc/CLsCQmtW/solana-Logo-Mark.png"
        },
        {
            name: "Strong Legends",
            symbol: "LGND",
            mint: "379232W1wUh7N3eHdxtqknsVwJLfCPbz9vzraEHkVE8g",
            image: ""
        }
    ]
    let data = LOCAL;
    if (process.env.SOLANA_CONFIG == "devnet") {
        data = DEVNET
    }
    return data;
}

const getExToken = async (_req: Request, res: Response) => {
    try {
      
        return res.status(200).json({ data: getMints() });
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}
const getExTokenWithPrice = async (_req: Request, res: Response) => {
    try {
        const priceData = await cache.get("prices");
        return res.status(200).json({ data: priceData });
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}
export default {
    getExToken,
    getExTokenWithPrice
}