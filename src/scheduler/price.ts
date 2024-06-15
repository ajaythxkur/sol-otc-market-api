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
      image: 'https://pbs.twimg.com/profile_images/1472933274209107976/6u-LQfjG_400x400.jpg',
    },
  ]
  const DEVNET_MINTS = [
    {
      name: 'SOLANA',
      symbol: 'SOL',
      mint: NATIVE_MINT.toBase58(),
      image: 'https://pbs.twimg.com/profile_images/1472933274209107976/6u-LQfjG_400x400.jpg',
    },
    {
      name: 'USDC Dev',
      symbol: 'USDC',
      mint: 'Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr',
      image: 'https://www.circle.com/hubfs/Pressroom/brandkit/stablecoin-logos/usdc-icon-full-color-darkbg.svg',
    },
  ]

  const MAINNET_MINTS = [
    {
      name: 'SOLANA',
      symbol: 'SOL',
      mint: NATIVE_MINT.toBase58(),
      image: 'https://pbs.twimg.com/profile_images/1472933274209107976/6u-LQfjG_400x400.jpg',
    },
    {
      name: 'USD Coin',
      symbol: 'USDC',
      mint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
      image: 'https://www.circle.com/hubfs/Pressroom/brandkit/stablecoin-logos/usdc-icon-full-color-darkbg.svg',
    },
    {
      name: 'Tether USD',
      symbol: 'USDT',
      mint: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
      image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRu0ODXL5NcOobKilKY3OgDPNAeU_n_-ZqfNpjhrV-DZjeRz7BH',
    },
    // {
    //   name: 'Jupiter',
    //   symbol: 'JUP',
    //   mint: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
    //   image: 'https://jup.ag/svg/jupiter-logo.svg',
    // },
   
  ]

const getPrice = async() => {
    try{
    console.log(`Fetching prices every 5 minute`)
    let exTokenMints = MAINNET_MINTS;
    if(process.env.SOLANA_ENV == "devnet"){
        exTokenMints = DEVNET_MINTS;
    }
    if(process.env.SOLANA_ENV == "localnet"){
      exTokenMints = LOCAL_MINTS
    }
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
    if(process.env.SOLANA_ENV == "devnet"){
      prices.push(
        {
          name: 'USDC Devnet',
          symbol: 'USDC',
          mint: 'Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr',
          image: 'https://www.circle.com/hubfs/Pressroom/brandkit/stablecoin-logos/usdc-icon-full-color-darkbg.svg',
          price: "1",
          volume: 7726267272
        },
      )
    }
    console.log(prices)
    cache.set("prices", prices, 2 * 60 * 1000000)
}catch(err:any){
    console.log(err)
    console.log(`[hellomoon]: Error ${err.message}`)
}
}
cron.schedule("5 * * * * *", () => {
    getPrice()
})
getPrice()