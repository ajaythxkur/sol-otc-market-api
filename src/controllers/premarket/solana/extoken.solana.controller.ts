import { Request, Response } from "express";
export const EX_TOKEN_ARR = [
    {
        name: "Solana",
        symbol: "SOL",
        mint: null
    }
]
const getExToken = async(req: Request, res: Response) => {
    try{
        return res.status(200).json({ data: EX_TOKEN_ARR });
    }catch(err: any){
        return res.status(500).json({ error: err.message });
    }
}
export default {
    getExToken
}