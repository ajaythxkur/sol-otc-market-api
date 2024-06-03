import { Request, Response } from "express";
import { program, programAdmin } from "../../../programs/solana/program.solana";
import { web3 } from "@coral-xyz/anchor";
import _ from "lodash"
export const CONFIG_SEED_PREFIX= "config";
const [pda, _bump] = web3.PublicKey.findProgramAddressSync(
    [Buffer.from(CONFIG_SEED_PREFIX), programAdmin.toBuffer()],
    program.programId
);
export const configPda = pda;
const getConfig = async(_req: Request, res: Response) => {
    try {
        const config = await program.account.config.fetch(configPda);
        const pickedConfig = _.pick(config, ["feeSettle", "feeCancel", "refBonus"]);
        return res.status(200).json({ data: {
            feeSettle: Number(pickedConfig.feeSettle),
            feeCancel: Number(pickedConfig.feeCancel),
            refBonus: Number(pickedConfig.refBonus),
        }})
    } catch (error: any) {
        return res.status(500).json({ error: error.message })
    }
}

export default {
    getConfig
}