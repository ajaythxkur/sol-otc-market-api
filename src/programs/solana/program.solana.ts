import idl from "./idl.json";
import { TradingEngine } from "./types";
import { AnchorProvider, Idl, Program, Wallet, setProvider, web3 } from "@coral-xyz/anchor";
let endpoint = "http://127.0.0.1:8899";
const SOLANA_CONFIG = process.env.SOLANA_CONFIG!;
if(SOLANA_CONFIG && SOLANA_CONFIG === ("devnet" || "mainnet" || "testnet")){
    endpoint = web3.clusterApiUrl(SOLANA_CONFIG)
}
const connection: web3.Connection = new web3.Connection(endpoint);
const keypair = web3.Keypair.generate();
console.log(keypair.publicKey);

const wallet: Wallet = new Wallet(keypair);
const provider = new AnchorProvider(connection, wallet, { commitment: "confirmed"});
setProvider(provider);
const prog: any = new Program(idl as Idl);
export const program = prog as Program<TradingEngine>;
export const programAdmin = new web3.PublicKey(process.env.SOLANA_PROGRAM_ADMIN!);