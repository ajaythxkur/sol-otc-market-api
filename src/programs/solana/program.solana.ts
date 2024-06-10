import idl from "./idl.json";
import { PremarketSolanaContract } from "./types";
import { AnchorProvider, Idl, Program, Wallet, setProvider, web3 } from "@coral-xyz/anchor";

export const programAdmin = new web3.PublicKey(process.env.CONFIG_OWNER!)
export const getProgram = () => {
    let endpoint = "http://127.0.0.1:8899";
    const SOLANA_CONFIG = process.env.SOLANA_CONFIG!;
    if(SOLANA_CONFIG && SOLANA_CONFIG === ("devnet" || "mainnet" || "testnet")){
        endpoint = web3.clusterApiUrl(SOLANA_CONFIG)
    }
    const connection: web3.Connection = new web3.Connection(endpoint);
    const keypair = web3.Keypair.generate();
    console.log(`[solana]: new pubkey ${keypair.publicKey.toBase58()}`)
    const wallet: Wallet = new Wallet(keypair);
    const provider = new AnchorProvider(connection, wallet, { commitment: "confirmed"});
    setProvider(provider);
    const prog: any = new Program(idl as Idl);
    const program = prog as Program<PremarketSolanaContract>;
    // program.addEventListener("offerCreated", async(event: any)=>{
    //     console.log(event)
    // })
    // program.addEventListener("offerCancelled", async(event: any)=>{
    //     console.log(event)
    // })
    // program.addEventListener("orderCreated", async(event: any)=>{
    //     console.log(event)
    // })
    // program.addEventListener("orderSettled", async(event: any)=>{
    //     console.log(event)
    // })
    // program.addEventListener("orderClaimed", async(event: any)=>{
    //     console.log(event)
    // })
    return program;
}