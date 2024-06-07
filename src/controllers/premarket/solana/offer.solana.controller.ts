import { Request, Response } from "express";
import { getProgram } from "../../../programs/solana/program.solana";
import * as anchor from "@coral-xyz/anchor"
import * as bs58 from "bs58"
import _ from "lodash";
import { getMints } from "./extoken.solana.controller";
const getOffers = async(req: Request, res: Response) => {
    try {
        const { authority, token } = req.query;
        const filters = [];
        if(authority){
            const authorityOffset = 8 + 1;
            const pubkey = new anchor.web3.PublicKey(authority);
            filters.push({
                memcmp:{
                    offset: authorityOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            })
        }
        if(token){
            const tokenOffset = 8 + 65;
            const pubkey = new anchor.web3.PublicKey(token);
            filters.push({
                memcmp:{
                    offset: tokenOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            })
        }
        const program = await getProgram();
        const offerAccounts = await program.account.offer.all(filters);
        const offers = _.orderBy(_.map(offerAccounts, (offer)=>{
            const exTokenMints = getMints();
            const exToken = _.find(exTokenMints, (ex)=> ex.mint === offer.account.exToken.toBase58());
            return {
                pubkey: offer.publicKey,
                authority: offer.account.authority,
                config: offer.account.config,
                token_config: offer.account.tokenConfig,
                id: Number(offer.account.id),
                created_at: Number(offer.account.createdAt),
                mark_price: Number(offer.account.markPrice),
                price_per_token: Number(offer.account.pricePerToken),
                amount: Number(offer.account.amount),
                filled_amount: Number(offer.account.filledAmount),
                remaining_amount: Number(offer.account.amount) - Number(offer.account.filledAmount),
                ex_token: exToken,
                is_full_match: offer.account.isFullMatch,
                status: _.keys(offer.account.status)[0],
                offer_type: _.keys(offer.account.offerType)[0],
                collateral: Number(offer.account.pricePerToken) * Number(offer.account.amount)
            }
        }), ["created_at"], ["asc"]);
        return res.status(200).json({ data: offers })
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}

export default {
    getOffers
}