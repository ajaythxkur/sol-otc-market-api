import { Request, Response } from "express";
import { getProgram } from "../../../programs/solana/program.solana";
import * as anchor from "@coral-xyz/anchor"
import * as bs58 from "bs58"
import _ from "lodash";
const getOrders = async (req: Request, res: Response) => {
    try {
        const { buyer, seller, offer } = req.query;
        const filters = [];
        if (buyer) {
            const buyerOffset = 8 + 1;
            const pubkey = new anchor.web3.PublicKey(buyer);
            filters.push({
                memcmp: {
                    offset: buyerOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            })
        }
        if(seller){
            const sellerOffset = 8 + 1 + 32;
            const pubkey = new anchor.web3.PublicKey(seller);
            filters.push({
                memcmp: {
                    offset: sellerOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            })
        }
        if (offer) {
            const offerOffset = 8 + 137;
            const pubkey = new anchor.web3.PublicKey(offer);
            filters.push({
                memcmp: {
                    offset: offerOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            })
        }
        const program = await getProgram();
        const orderAccounts = await program.account.order.all(filters);
        const orders = _.orderBy(_.map(orderAccounts, (order) => {
            return {
                pubkey: order.publicKey,
                buyer: order.account.buyer,
                seller: order.account.seller,
                config: order.account.config,
                token_config: order.account.tokenConfig,
                id: Number(order.account.id),
                created_at: Number(order.account.createdAt),
                mark_price: Number(order.account.markPrice),
                price_per_token: Number(order.account.pricePerToken),
                amount: Number(order.account.amount),
                status: _.keys(order.account.status)[0]
            }
        }), ["created_at"], ["asc"]);
        return res.status(200).json({ data: orders })
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}

export default {
    getOrders
}