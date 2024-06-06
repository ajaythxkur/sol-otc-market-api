import { Request, Response } from "express";
// import { program } from "../../../programs/solana/program.solana";
// import { configPda } from "./config.solana.controller";
// import _ from "lodash";
// import { web3 } from "@coral-xyz/anchor";
// import BN from "bn.js"
// import * as bs58 from "bs58";
// export const TOKEN_CONFIG_SEED_PREFIX = "token_config";
// export const createTokenConfigPda = (id: number) => {
//     const [pda, _bump] = web3.PublicKey.findProgramAddressSync(
//         [Buffer.from(TOKEN_CONFIG_SEED_PREFIX), configPda.toBuffer(), new BN(id).toArrayLike(Buffer, "le", 8)],
//         program.programId
//     )
//     return pda;
// }
const getTokenConfigs = async (req: Request, res: Response) => {
    // try {
    //     const { status } = req.query;
    //     const filters = [
    //         {

    //         memcmp: {
    //             offset: 8 + 8,
    //             bytes: bs58.encode(Buffer.from("The"))
    //         }
    //     }
    // ];
    //     if(status){

    //     }
    //     // filters.push({
    //     //     memcmp:{
    //     //         offset: 8,
    //     //         bytes: bs58.encode()
    //     //     }
    //     // })
    //     const tokenConfig = await program.account.tokenConfig.all(filters);
    //     const pickedTokenConfig = _.map(tokenConfig, (token) => {
    //         let settleEnds = null;
    //         if (token.account.settleStarts && token.account.settleDuration) {
    //             settleEnds = Number(token.account.settleStarts) + (Number(token.account.settleDuration) * 1000);
    //         }
    //         return {
    //             publicKey: token.publicKey,
    //             name: token.account.name,
    //             logo: token.account.logo,
    //             symbol: token.account.symbol,
    //             settleStarts: token.account.settleStarts,
    //             settleDuration: token.account.settleDuration,
    //             settleEnds,
    //             website: token.account.website,
    //             twitter: token.account.twitter,
    //             tokenStatus: token.account.status
    //         }
    //     })
    //     return res.status(200).json({ data: pickedTokenConfig })
    // } catch (error: any) {
    //     return res.status(500).json({ error: error.message })
    // }
}
const getTokenConfig = async (req: Request, res: Response) => {
    // try {
    //     const publicKey = req.params.publicKey;
    //     const tokenConfig = await program.account.tokenConfig.fetch(new web3.PublicKey(publicKey));
    //     let settleEnds = null;
    //     if (tokenConfig.settleStarts && tokenConfig.settleDuration) {
    //         settleEnds = Number(tokenConfig.settleStarts) + (Number(tokenConfig.settleDuration) * 1000);
    //     }
    //     const pickedTokenConfig = {
    //         name: tokenConfig.name,
    //         logo: tokenConfig.logo,
    //         symbol: tokenConfig.symbol,
    //         settleStarts: tokenConfig.settleStarts,
    //         settleDuration: tokenConfig.settleDuration,
    //         settleEnds,
    //         website: tokenConfig.website,
    //         twitter: tokenConfig.twitter
    //     }
    //     return res.status(200).json({ data: pickedTokenConfig })
    // } catch (error: any) {
    //     return res.status(500).json({ error: error.message })
    // }
}
export default {
    getTokenConfigs,
    getTokenConfig,
}