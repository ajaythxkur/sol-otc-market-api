import cron from "node-cron"
import NodeCache from "node-cache"
import axios from "axios"
export const cache = new NodeCache();
import { RestClient, TokenPricesRequest } from "@hellomoon/api";
import { getMints } from "../controllers/premarket/solana/extoken.solana.controller";
import _ from "lodash";
const client = new RestClient(process.env.HELLO_MOON_BEARER!);


const getPrice = async() => {
    try{
    console.log(`Fetching prices every 1 minute`)
    const mints = getMints();
    const arrayOfMints = mints.map(token=> token.mint);
    const response = await client.send(new TokenPricesRequest({
        granularity: "ONE_HOUR",
        mint: arrayOfMints,
        pagination: {
            limit: 20,
            offset: 0
        }
    }))
    const prices = response?.data.map(token=> {
        const price = token.price / 10 ** 6;
        const volume = token.volume / 10 ** 6;
        const mint = _.find(mints, (ex) => ex.mint === token.mint)
        return {
            ...mint,
            price,
            volume
        }
    })
    cache.set("prices", prices, 2 * 60 * 1000000)
}catch(err:any){
    console.log(`[hellomoon]: Error ${err.message}`)
}
}
cron.schedule("1 * * * * *", () => {
    getPrice()
})
getPrice()