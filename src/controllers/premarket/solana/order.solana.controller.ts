import { Request, Response } from "express";
import { getProgram, programAdmin } from "../../../programs/solana/program.solana";
import * as anchor from "@coral-xyz/anchor"
import * as bs58 from "bs58"
import _ from "lodash";
import { getMints } from "./extoken.solana.controller";
import { CONFIG_SEED_PREFIX } from "./config.solana.controller";
const OFFER_SEED = "offer"
const getOrders = async (req: Request, res: Response) => {
    try {
        const { buyer, seller, offer, token } = req.query;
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
        if (seller) {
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
        if (token) {
            const tokenOffset = 8 + 97;
            const pubkey = new anchor.web3.PublicKey(token);
            filters.push({
                memcmp: {
                    offset: tokenOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            })
        }
        const program = await getProgram();
        const orderAccounts = await program.account.order.all(filters);
        const orders = _.orderBy(_.map(orderAccounts, (order) => {
            const exTokenMints = getMints();
            const exToken = _.find(exTokenMints, (ex) => ex.mint === order.account.exToken.toBase58());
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
                status: _.keys(order.account.status)[0],
                ex_token: exToken,
                collateral: Number(order.account.pricePerToken) * Number(order.account.amount),
                order_type: _.keys(order.account.orderType)[0],
            }
        }), ["created_at"], ["asc"]);
        return res.status(200).json({ data: orders })
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}
const getAssets = async (req: Request, res: Response) => {
    try {
        const program = getProgram()
        const authority = req.params.authority;
        const authorityPubkey = new anchor.web3.PublicKey(authority);
        const tokenConfig = await program.account.tokenConfig.all();
        const tokenOfferOffset = 8 + 65;
        const authorityOfferOffset = 8 + 1;
        const buyerOrderOffset = 8 + 1;
        const sellerOrderOffset = 8 + 1 + 32;
        const tokenOrderOffset = 8 + 97;
        const tokenConfigData = await Promise.all(_.map(tokenConfig, async (token) => {
            const newProgram = getProgram()
            const offerAccounts = await newProgram.account.offer.all([
                {
                    memcmp: {
                        offset: tokenOfferOffset,
                        bytes: bs58.encode(token.publicKey.toBuffer())
                    }
                },
                {
                    memcmp: {
                        offset: authorityOfferOffset,
                        bytes: bs58.encode(authorityPubkey.toBuffer())
                    }
                }
            ]);
            const newProgram2 = getProgram()
            const buyOrderAccounts = await newProgram2.account.order.all([
                {
                    memcmp: {
                        offset: tokenOrderOffset,
                        bytes: bs58.encode(token.publicKey.toBuffer())
                    }
                },
                {
                    memcmp: {
                        offset: buyerOrderOffset,
                        bytes: bs58.encode(authorityPubkey.toBuffer())
                    }
                }
            ]);
            const newProgram3 = getProgram()
            const sellOrderAccounts = await newProgram3.account.order.all([
                {
                    memcmp: {
                        offset: tokenOrderOffset,
                        bytes: bs58.encode(token.publicKey.toBuffer())
                    }
                },
                {
                    memcmp: {
                        offset: sellerOrderOffset,
                        bytes: bs58.encode(authorityPubkey.toBuffer())
                    }
                }
            ]);

            const mergedOrders = [...buyOrderAccounts, ...sellOrderAccounts];
            const amount = _.reduce(
                mergedOrders,
                (prev, next) => {
                    return prev + Number(next.account.amount)
                },
                0,
            )
            //make same for mark_price
            const value = _.reduce(
                mergedOrders,
                (prev, next) => {
                    return prev + Number(next.account.amount) * next.account.markPrice
                },
                0,
            )
            return {
                pubkey: token.publicKey.toBase58(),
                name: token.account.name,
                logo: token.account.logo,
                symbol: token.account.symbol,
                offers: offerAccounts.length,
                orders: mergedOrders.length,
                amount: amount,
                value: value,
                settle_starts: token.account.settleStarts
                    ? Number(token.account.settleStarts)
                    : null,
                settle_ends: token.account.settleStarts
                    ? Number(token.account.settleStarts) + Number(token.account.settleDuration)
                    : null,
                website: token.account.website,
                twitter: token.account.twitter,
                status: _.keys(token.account.status)[0]
            }
        }))
        return res.status(200).json({ data: tokenConfigData })
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }

}

const getUserOrders = async(req: Request, res: Response) => {
    try {
        const { token } = req.query;
        const authority = req.params.authority;
        const pubkey = new anchor.web3.PublicKey(authority);
        const program = getProgram()
        const orderTokenOffset = 8 + 97;
        const buyOffset = 8 + 1;
        const buyOrderFilters = [
            {
                memcmp: {
                    offset: buyOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            }
        ];
        const sellOffset = 8 + 1 + 32;
        const sellOrderFilters = [
            {
                memcmp: {
                    offset: sellOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            }
        ]

        if (token) {
            const tokenPubkey = new anchor.web3.PublicKey(token);
            buyOrderFilters.push({
                memcmp: {
                    offset: orderTokenOffset,
                    bytes: bs58.encode(tokenPubkey.toBuffer())
                }
            })
            sellOrderFilters.push({
                memcmp: {
                    offset: orderTokenOffset,
                    bytes: bs58.encode(tokenPubkey.toBuffer())
                }
            })
        }
        const buyOrderAccounts = await program.account.order.all(buyOrderFilters)
        const sellOrderAccounts = await program.account.order.all(sellOrderFilters);
        const mergedAccounts = [...buyOrderAccounts, ...sellOrderAccounts];
        const tokenPdaArr: anchor.web3.PublicKey[] = [];
        const accounts = _.orderBy(_.map(mergedAccounts, (order) => {
            const exTokenMints = getMints();
            const exToken = _.find(exTokenMints, (ex) => ex.mint === order.account.exToken.toBase58());
            if (!_.some(tokenPdaArr, (token) => token.toBase58() === order.account.tokenConfig.toBase58())) {
                tokenPdaArr.push(order.account.tokenConfig)
            }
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
                status: _.keys(order.account.status)[0],
                ex_token: exToken,
                collateral: Number(order.account.pricePerToken) * Number(order.account.amount),
                order_type: _.keys(order.account.orderType)[0],
                offer: order.account.offer,
                offer_id: Number(order.account.offerId),
                token_id: Number(order.account.tokenId),
            }
        }), ["created_at"], ["desc"]);
        const tokenAccounts = await program.account.tokenConfig.fetchMultiple(tokenPdaArr);
        const availableTokens = _.compact(tokenAccounts);
        const newOrders = _.map(accounts, (order)=>{
            const token = _.find(availableTokens, token=> Number(token.id) === order.token_id);
            return {
                ...order,
                logo: token?.logo,
                symbol: token?.symbol,
                name: token?.name
            }
        })
        // const tradingAccounts = _.filter(accounts, (order) => order.status == "settled" || order.status == "claimed");
        const trading_volume = _.reduce(accounts, (prev, next) => {
            return prev + (next.mark_price * next.amount)
        }, 0)
       
        return res.status(200).json({ data: { trading_volume, orders: newOrders } })

    } catch (error: any) {
        return res.status(500).json({ error: error.message })
    }
}

const getUserAssetInfo = async (req: Request, res: Response) => {
    try {
        const { token } = req.query;
        const authority = req.params.authority;
        const pubkey = new anchor.web3.PublicKey(authority);
        const program = getProgram()
        const orderTokenOffset = 8 + 97;
        const buyOffset = 8 + 1;
        const buyOrderFilters = [
            {
                memcmp: {
                    offset: buyOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            }
        ];
        const sellOffset = 8 + 1 + 32;
        const sellOrderFilters = [
            {
                memcmp: {
                    offset: sellOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            }
        ]
        const offerUserOffset = 8 + 1;
        const offerTokenOffset = 8 + 65;
        const offerFilters = [
            {
                memcmp: {
                    offset: offerUserOffset,
                    bytes: bs58.encode(pubkey.toBuffer())
                }
            }
        ]
        if (token) {
            const tokenPubkey = new anchor.web3.PublicKey(token);
            buyOrderFilters.push({
                memcmp: {
                    offset: orderTokenOffset,
                    bytes: bs58.encode(tokenPubkey.toBuffer())
                }
            })
            sellOrderFilters.push({
                memcmp: {
                    offset: orderTokenOffset,
                    bytes: bs58.encode(tokenPubkey.toBuffer())
                }
            })
            offerFilters.push({
                memcmp: {
                    offset: offerTokenOffset,
                    bytes: bs58.encode(tokenPubkey.toBuffer())
                }
            })
        }
        const buyOrderAccounts = await program.account.order.all(buyOrderFilters)
        const sellOrderAccounts = await program.account.order.all(sellOrderFilters);
        const mergedAccounts = [...buyOrderAccounts, ...sellOrderAccounts];
        var offerPdaString: anchor.web3.PublicKey[] = []
        const accounts = _.orderBy(_.map(mergedAccounts, (order) => {
            const exTokenMints = getMints();
            const exToken = _.find(exTokenMints, (ex) => ex.mint === order.account.exToken.toBase58());
            if (!_.some(offerPdaString, (offerPda) => offerPda.toBase58() === order.account.offer.toBase58())) {
                offerPdaString.push(order.account.offer)
            }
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
                status: _.keys(order.account.status)[0],
                ex_token: exToken,
                collateral: Number(order.account.pricePerToken) * Number(order.account.amount),
                order_type: _.keys(order.account.orderType)[0],
                offer: order.account.offer
            }
        }), ["created_at"], ["desc"]);

        // const tradingAccounts = _.filter(accounts, (order) => order.status == "settled" || order.status == "claimed");
        const trading_volume = _.reduce(accounts, (prev, next) => {
            return prev + (next.mark_price * next.amount)
        }, 0)
        const newProgram1 = getProgram()
        const userOffers = await newProgram1.account.offer.all(offerFilters);
        const offersByUser = _.map(userOffers, (offer) => {
            const exTokenMints = getMints();
            const exToken = _.find(exTokenMints, (ex) => ex.mint === offer.account.exToken.toBase58());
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
                collateral: Number(offer.account.pricePerToken) * Number(offer.account.amount),
                settle_count: Number(offer.account.settleCount)
            }
        })
        const userOfferPdas: anchor.web3.PublicKey[] = _.map(userOffers, (offer) => offer.publicKey);
        const uniquePdas = offerPdaString.filter(obj => !userOfferPdas.some(o => o.toBase58() === obj.toBase58()));
        let newOfferAccounts = offersByUser;
        if (uniquePdas.length > 0) {
            const newProgram2 = getProgram()
            const offerAccounts = await newProgram2.account.offer.fetchMultiple(uniquePdas);
            const availableOffers = _.compact(offerAccounts);
            const offerAcc = _.map(availableOffers, (offer) => {
                const exTokenMints = getMints();
                const exToken = _.find(exTokenMints, (ex) => ex.mint === offer.exToken.toBase58());

                const offerPda = anchor.web3.PublicKey.findProgramAddressSync(
                    [Buffer.from(OFFER_SEED), offer.config.toBuffer(), offer.tokenConfig.toBuffer(), offer.id.toArrayLike(Buffer, "le", 8)],
                    program.programId
                )
                return {
                    pubkey: offerPda[0],
                    authority: offer.authority,
                    config: offer.config,
                    token_config: offer.tokenConfig,
                    id: Number(offer.id),
                    created_at: Number(offer.createdAt),
                    mark_price: Number(offer.markPrice),
                    price_per_token: Number(offer.pricePerToken),
                    amount: Number(offer.amount),
                    filled_amount: Number(offer.filledAmount),
                    remaining_amount: Number(offer.amount) - Number(offer.filledAmount),
                    ex_token: exToken,
                    is_full_match: offer.isFullMatch,
                    status: _.keys(offer.status)[0],
                    offer_type: _.keys(offer.offerType)[0],
                    collateral: Number(offer.pricePerToken) * Number(offer.amount),
                    settle_count: Number(offer.settleCount)
                }
            })
            _.forEach(offerAcc, (offer) => {
                newOfferAccounts.push(offer)
            })
        }
        const result = _.map(newOfferAccounts, (offer) => {
            const orders = _.filter(accounts, (order) => order.offer.toBase58() === offer.pubkey.toBase58());
            return {
                ...offer,
                orders
            }
        })
        return res.status(200).json({ data: { trading_volume, offers: result } })

    } catch (error: any) {
        return res.status(500).json({ error: error.message })
    }
}

export default {
    getOrders,
    getAssets,
    getUserAssetInfo,
    getUserOrders
}