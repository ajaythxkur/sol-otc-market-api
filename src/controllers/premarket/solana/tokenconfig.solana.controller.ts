import { Request, Response } from "express";
import * as bs58 from "bs58";
import { getProgram } from "../../../programs/solana/program.solana";
import _ from "lodash";
import { TOKEN_STATUS } from "../../../common/variables";
import { getTokenEveryAmount } from "../../../common/helper";
import { web3 } from "@coral-xyz/anchor"
type TokenStatusKey = keyof typeof TOKEN_STATUS;
function isTokenStatusKey(status: any): status is TokenStatusKey {
    return typeof status === 'string' && status in TOKEN_STATUS;
}
const getTokens = async (req: Request, res: Response) => {
    try {
        const program = getProgram()
        const { status } = req.query;
        const statusOffset = 8 + 348;
        const filters = [];
        if (isTokenStatusKey(status)) {
            filters.push({
                memcmp: {
                    offset: statusOffset,
                    bytes: bs58.encode([TOKEN_STATUS[status]])
                }
            })
        }

        const tokenConfig = await program.account.tokenConfig.all(filters);
        const tokenOfferOffset = 8 + 65;
        const tokenConfigData = await Promise.all(_.map(tokenConfig, async (token) => {
            const newProgram = getProgram()
            const offerAccounts = await newProgram.account.offer.all([
                {
                    memcmp: {
                        offset: tokenOfferOffset,
                        bytes: bs58.encode(token.publicKey.toBuffer())
                    }
                }
            ]);
            const orderedOffers = _.orderBy(
                offerAccounts,
                [(offer) => Number(offer.account.createdAt)],
                ['desc'],
            )
            
            const { last_price, last_price_change, vol24hr, vol24hr_change, volAll } =
                getTokenEveryAmount(orderedOffers)
            return {
                pubkey: token.publicKey.toBase58(),
                name: token.account.name,
                logo: token.account.logo,
                symbol: token.account.symbol,
                last_price,
                last_price_change,
                vol24hr,
                vol24hr_change,
                volAll,
                settle_starts: token.account.settleStarts
                    ? Number(token.account.settleStarts)
                    : null,
                settle_ends: token.account.settleStarts
                    ? Number(token.account.settleStarts) + Number(token.account.settleDuration)
                    : null,
                website: token.account.website,
                twitter: token.account.twitter,
                status: _.keys(token.account.status)[0],
                settle_time: token.account.settleTime
                ? Number(token.account.settleTime)
                : null,
                settle_duration: Number(token.account.settleDuration)
            }
        }))
        return res.status(200).json({ data: tokenConfigData })
    } catch (error: any) {
        return res.status(500).json({ error: error.message })
    }
}
const getTokenInfo = async (req: Request, res: Response) => {
    try {
        const program = getProgram()
        const publicKey = req.params.publicKey;
        const tokenPda = new web3.PublicKey(publicKey);
        const token = await program.account.tokenConfig.fetch(tokenPda);
        
        const tokenOfferOffset = 8 + 65;
        const offerAccounts = await program.account.offer.all([
            {
                memcmp: {
                    offset: tokenOfferOffset,
                    bytes: bs58.encode(tokenPda.toBuffer())
                }
            }
        ]);
        const orderedOffers = _.orderBy(
            offerAccounts,
            [(offer) => Number(offer.account.createdAt)],
            ['desc'],
        )
        const { last_price, last_price_change, vol24hr, vol24hr_change, volAll } =
            getTokenEveryAmount(orderedOffers)
        const pickedTokenConfig = {
            pubkey: publicKey,
            name: token.name,
            logo: token.logo,
            symbol: token.symbol,
            last_price,
            last_price_change,
            vol24hr,
            vol24hr_change,
            volAll,
            settle_starts: token.settleStarts
                ? Number(token.settleStarts)
                : null,
            settle_ends: token.settleStarts
                ? Number(token.settleStarts) + Number(token.settleDuration)
                : null,
            website: token.website,
            twitter: token.twitter,
            status: _.keys(token.status)[0],
            settle_time: token.settleTime
            ? Number(token.settleTime)
            : null,
            settle_duration: Number(token.settleDuration)
        }
        return res.status(200).json({ data: pickedTokenConfig })
    } catch (error: any) {
        return res.status(500).json({ error: error.message })
    }
}
export default {
    getTokens,
    getTokenInfo,
}