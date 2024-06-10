import { Request, Response } from "express";
import { NATIVE_MINT } from "@solana/spl-token"
import { cache } from "../../../scheduler/price";

const getExTokenWithPrice = async (_req: Request, res: Response) => {
    try {
        const priceData = await cache.get("prices");
        return res.status(200).json({ data: priceData });
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}
export default {
    getExTokenWithPrice
}