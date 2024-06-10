import { Client, IntentsBitField, TextChannel } from "discord.js";
import embed from "./embed"
import { program } from "../programs/solana/program.solana";
import axios from "axios";
import _ from "lodash";
export const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
        IntentsBitField.Flags.DirectMessages,
    ]
});

(async () => {
    try {
        await client.login(process.env.DISCORD_BOT_TOKEN);
        client.on("ready", async (c) => {
            console.log(`[discord]: ${c.user.tag} is ready!!`);
        })
    } catch (err: any) {
        console.log(`[discord]: Error `, err.message)
    }
})();
