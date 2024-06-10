import idl from './idl.json'
import { PremarketSolanaContract } from './types'
import {
  AnchorProvider,
  Idl,
  Program,
  Wallet,
  setProvider,
  web3,
} from '@coral-xyz/anchor'

export const programAdmin = new web3.PublicKey(process.env.DEPLOYER!)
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
export const program = prog as Program<PremarketSolanaContract>
