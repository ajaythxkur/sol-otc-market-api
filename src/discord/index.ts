import { Client, IntentsBitField, EmbedBuilder, TextChannel } from "discord.js";
import idl from '../programs/solana/idl.json';
import { PremarketSolanaContract } from '../programs/solana/types';
import "../database/mongo"
import {
    AnchorProvider,
    Idl,
    Program,
    Wallet,
    setProvider,
    web3,
} from '@coral-xyz/anchor'
import _ from "lodash";
import User from "../database/user.schema";
export const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
        IntentsBitField.Flags.DirectMessages,
    ]
});
const FRONTEND_URL = process.env.FRONTEND_URI;
const EXPLORER = `https://explorer.solana.com/tx/`;
(async () => {
    try {
        await client.login(process.env.DISCORD_BOT_TOKEN);
        client.on("ready", async (c) => {
            console.log(`[discord]: ${c.user.tag} is ready!!`);
        })
        let endpoint = 'http://127.0.0.1:8899'
        const SOLANA_ENV = process.env.SOLANA_ENV!
        if (SOLANA_ENV && SOLANA_ENV === ('devnet' || 'mainnet' || 'testnet')) {
            endpoint = web3.clusterApiUrl(SOLANA_ENV)
        }
        const connection: web3.Connection = new web3.Connection(endpoint)
        const keypair = web3.Keypair.generate();
        const wallet: Wallet = new Wallet(keypair)
        const provider = new AnchorProvider(connection, wallet, {
            commitment: 'confirmed',
        })
        setProvider(provider)
        const prog: any = new Program(idl as Idl)
        const program = prog as Program<PremarketSolanaContract>;
        let offerCreatedEventCount = 0;
        program.addEventListener("offerCreated", async (event: any, _slot, sig) => {
            if (offerCreatedEventCount == 1) {
                offerCreatedEventCount = 0;
                return;
            }
            console.log("offerCreatedEvent => ", event)
            const token = await program.account.tokenConfig.fetch(event.tokenConfig);
            const offerType = _.keys(event.offerType)[0];
            const embedMsg = new EmbedBuilder()
                .setTitle(`Offer Added in Premarket !`)
                .setDescription(`New ${offerType} offer received on \`${token.symbol}\``)
                .setURL(`${FRONTEND_URL}/pre/${event.tokenConfig.toBase58()}?offer=${event.offer.toBase58()}`).setImage(token.logo)
                .addFields([
                    { name: "Amount", value: `${event.amount.toString()}`, inline: true},
                    { name: "Price", value: `$${event.markPrice.toString()}`, inline: true},
                    { name: `Txn`, value: `[View](${EXPLORER}${sig}?cluster=${process.env.SOLANA_ENV || 'custom&clusterUrl=http://localhost:8899'})`, inline: true},
                ])
                .setColor('#eeda2d');
            const tradingChannelId = "1083462079182295130";
            const channel = client.channels.cache.get(tradingChannelId) as TextChannel;
            if (channel) {
                channel.send({ embeds: [embedMsg] });
            }
            offerCreatedEventCount = 1;
        })
        let offerCancelledCount = 0;
        program.addEventListener("offerCancelled", async (event: any, _slot, sig) => {
            if(offerCancelledCount == 1){
                offerCancelledCount = 0
                return;
            }
            console.log("offerCancelledEvent => ", event)
            const authority = event.authority.toBase58();
            const token = await program.account.tokenConfig.fetch(event.tokenConfig);
            const embedMsg = new EmbedBuilder()
            .setColor("#eeda2d")
            .setTitle("Premarket offer Cancelled!")
            .setDescription(`Your premarket offer on ${token.name} was cancelled!*`)
            .setURL(`${FRONTEND_URL}/dashboard/${authority}/${event.tokenConfig.toBase58()}?offer=${event.offer.toBase58()}`)
            .setImage(token.logo)
            .addFields([
                { name: "Remaining Amount", value: `${event.remainingAmount.toString()}`, inline: true},
                { name: "Filled Amount", value: `${event.filledAmount.toString()}`, inline: true },
                { name: "Price", value: `$${event.markPrice.toString()}`, inline: true},
                { name: `Txn`, value: `[View](${EXPLORER}${sig}?cluster=${process.env.SOLANA_ENV || 'custom&clusterUrl=http://localhost:8899'})`, inline: true},
            ])
            const userDB = await User.findOne({ solanaAddress: authority });
            if (userDB && userDB.discordId && (userDB.notification == true)) {
                const user = await client.users.fetch(userDB.discordId);
                if (user) {
                    user.send({ embeds: [embedMsg] });
                }
            }
            offerCancelledCount = 1;
        })
        let orderCreatedCount = 0;
        program.addEventListener("orderCreated", async (event: any, _slot, sig) => {
            if(orderCreatedCount == 1){
                orderCreatedCount = 0
                return;
            }
            console.log("orderCreatedEvent => ", event)
            const token = await program.account.tokenConfig.fetch(event.tokenConfig);
            let authority = event.authority.toBase58();
            let orderBy = event.orderBy.toBase58();
            const offerType = _.keys(event.offerType)[0];
            const embedMsg = new EmbedBuilder()
            .setColor("#eeda2d")
            .setTitle("Premarket offer accepted!")
            .setDescription(`Your premarket offer on ${token.name} was accepted!*`)
            .setURL(`${FRONTEND_URL}/dashboard/${authority}/${event.tokenConfig.toBase58()}?offer=${event.offer.toBase58()}`)
            .setImage(token.logo)
            .addFields([
                { name: "Amount", value: `${event.amount.toString()}`, inline: true},
                { name: `${offerType === "buy" ? "Seller" : "Buyer"}`, value: `${orderBy}`, inline: true},
                { name: "Price", value: `${event.markPrice.toString()}`, inline: true },
                { name: `Txn`, value: `[View](${EXPLORER}${sig}?cluster=${process.env.SOLANA_ENV || 'custom&clusterUrl=http://localhost:8899'})`, inline: true},
            ])
            const userDB = await User.findOne({ solanaAddress: authority });
            if (userDB && userDB.discordId && (userDB.notification == true)) {
                const user = await client.users.fetch(userDB.discordId);
                if (user) {
                    user.send({ embeds: [embedMsg] });
                }
            }
            orderCreatedCount = 1;
        })
        let orderSettledCount = 0;
        program.addEventListener("orderSettled", async (event: any, _slot, sig) => {
            if(orderSettledCount == 1){
                orderSettledCount = 0
                return;
            }
            console.log("orderSettledEvent => ", event)
            const token = await program.account.tokenConfig.fetch(event.tokenConfig);
            let authority = event.authority.toBase58();
            let seller = event.seller.toBase58();
            let buyer = event.buyer.toBase58();
            const embedMsg = new EmbedBuilder()
            .setColor("#eeda2d")
            .setTitle("'Premarket offer Settled!")
            .setDescription(`Your premarket offer on ${token.name} was settled!*`)
            .setURL(`${FRONTEND_URL}/dashboard/${authority}/${event.tokenConfig.toBase58()}?offer=${event.offer.toBase58()}`)
            .setImage(token.logo)
            .addFields([
                { name: "Amount", value: `${event.amount.toString()}`, inline: true},
                { name: `Seller`, value: `${seller}`, inline: true},
                { name: "Price", value: `${event.markPrice.toString()}`, inline: true },
                { name: `Txn`, value: `[View](${EXPLORER}${sig}?cluster=${process.env.SOLANA_ENV || 'custom&clusterUrl=http://localhost:8899'})`, inline: true},
            ])
            const userDB = await User.findOne({ solanaAddress: buyer });
            if (userDB && userDB.discordId && (userDB.notification == true)) {
                const user = await client.users.fetch(userDB.discordId);
                if (user) {
                    user.send({ embeds: [embedMsg] });
                }
            }
            orderSettledCount = 1;
        })
        let orderClaimedCount = 0;
        program.addEventListener("orderClaimed", async (event: any, _slot, sig) => {
            if(orderClaimedCount == 1){
                orderClaimedCount = 0
                return;
            }
            const token = await program.account.tokenConfig.fetch(event.tokenConfig);
            let authority = event.authority.toBase58();
            let seller = event.seller.toBase58();
            let buyer = event.buyer.toBase58();
            const embedMsg = new EmbedBuilder()
            .setColor("#eeda2d")
            .setTitle("'Premarket offer Claimed!")
            .setDescription(`Your premarket offer on ${token.name} was claimed by Buyer!*`)
            .setURL(`${FRONTEND_URL}/dashboard/${authority}/${event.tokenConfig.toBase58()}?offer=${event.offer.toBase58()}`)
            .setImage(token.logo)
            .addFields([
                { name: "Amount", value: `${event.amount.toString()}`, inline: true},
                { name: `Buyer`, value: `${buyer}`, inline: true},
                { name: "Price", value: `${event.markPrice.toString()}`, inline: true },
                { name: `Txn`, value: `[View](${EXPLORER}${sig}?cluster=${process.env.SOLANA_ENV || 'custom&clusterUrl=http://localhost:8899'})`, inline: true},
            ])
            const userDB = await User.findOne({ solanaAddress: seller });
            if (userDB && userDB.discordId && (userDB.notification == true)) {
                const user = await client.users.fetch(userDB.discordId);
                if (user) {
                    user.send({ embeds: [embedMsg] });
                }
            }
            orderClaimedCount = 1;
        })
    } catch (err: any) {
        console.log(`[discord]: Error `, err.message)
    }
})();
