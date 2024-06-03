import { Request, Response } from "express";
import { NATIVE_MINT } from "@solana/spl-token"
export const EX_TOKEN_ARR_LOCAL_MINT = [
    {
        name: "SOLANA",
        symbol: "SOL",
        mint: NATIVE_MINT.toBase58()
    },
    {
        name: "Token A",
        symbol: "ATOKEN",
        mint: "HZcEtr2WDmDHUCkDvW92v9Ry5kYVQXgET16gGpjWCfZ"
    },
    {
        name: "Token B",
        symbol: "BTOKEN",
        mint: "7P8Qb6cQd4UYJK1Wsx7wwRN1c1beyyX5tqRNBeDeGzyF"
    }
]
export const DEVNET_EX_TOKEN_ARR = [
    {
        name: "Strong Legends",
        symbol: "LGND",
        mint: "379232W1wUh7N3eHdxtqknsVwJLfCPbz9vzraEHkVE8g"
    }
]
const getExToken = async(_req: Request, res: Response) => {
    try{
        let data = EX_TOKEN_ARR_LOCAL_MINT;
        if(process.env.SOLANA_CONFIG == "devnet"){
            data = DEVNET_EX_TOKEN_ARR
        }
        return res.status(200).json({ data: data });
    }catch(err: any){
        return res.status(500).json({ error: err.message });
    }
}
export default {
    getExToken
}