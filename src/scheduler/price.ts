import cron from "node-cron"
import NodeCache from "node-cache"
import axios from "axios"
export const cache = new NodeCache();
import { RestClient, TokenPricesRequest } from "@hellomoon/api";
import _ from "lodash";
import { NATIVE_MINT } from "@solana/spl-token";
const client = new RestClient(process.env.HELLO_MOON_BEARER!);
const LOCAL_MINTS = [
    {
      name: 'SOLANA',
      symbol: 'SOL',
      mint: NATIVE_MINT.toBase58(),
      image: 'https://i.postimg.cc/CLsCQmtW/solana-Logo-Mark.png',
    },
  ]
  const DEVNET_MINTS = [
    {
      name: 'SOLANA',
      symbol: 'SOL',
      mint: NATIVE_MINT.toBase58(),
      image: 'https://i.postimg.cc/CLsCQmtW/solana-Logo-Mark.png',
    },
    {
      name: 'USDT (Saber Devnet)',
      symbol: 'USDT',
      mint: 'EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS',
      image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png',
    },
    {
      name: 'USDC (Saber Devnet)',
      symbol: 'USDC',
      mint: '2tWC4JAdL4AxEFJySziYJfsAnW2MHKRo98vbAPiRDSk8',
      image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png',
    },
  ]

const getPrice = async() => {
    try{
    console.log(`Fetching prices every 5 minute`)
    let exTokenMints = LOCAL_MINTS;
    if(process.env.SOLANA_ENV == "devnet"){
        exTokenMints = DEVNET_MINTS;
    }
    console.log(exTokenMints)
    const arrayOfMints = exTokenMints.map(token=> token.mint);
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
        const mint = _.find(exTokenMints, (ex) => ex.mint === token.mint)
        return {
            ...mint,
            price: price.toFixed(2) || 1,
            volume
        }
    })
    const extrafortest = [
      {
        name: 'USDT (Saber Devnet)',
        symbol: 'USDT',
        mint: 'EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS',
        image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png',
        price: "1",
        volume: "7726267272"
      },
      {
        name: 'USDC (Saber Devnet)',
        symbol: 'USDC',
        mint: '2tWC4JAdL4AxEFJySziYJfsAnW2MHKRo98vbAPiRDSk8',
        image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/825.png',
        price: "1",
        volume: "7726267272"
      },
    ]
    cache.set("prices", [...prices, ...extrafortest], 2 * 60 * 1000000)
}catch(err:any){
    console.log(err)
    console.log(`[hellomoon]: Error ${err.message}`)
}
}
cron.schedule("5 * * * * *", () => {
    getPrice()
})
getPrice()