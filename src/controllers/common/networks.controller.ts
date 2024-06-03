import { Request, Response } from "express"

const NETWORKS = [
    {
        name: "Solana",
        isActive: true,
        image: ""
    },
    {
        name: "Ethereum",
        isActive: false,
        image: ""
    },
    {
        name: "Aptos",
        isActive: false,
        image: ""
    }
]
const getNetworks = async(_req: Request, res: Response) => {
    try {
        return res.status(200).json({ data: NETWORKS})
    } catch (error: any) {
        return res.status(500).json({ error: error.message })
    }
}
export default {
    getNetworks
}