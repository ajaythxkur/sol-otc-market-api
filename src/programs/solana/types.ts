/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/trading_engine.json`.
 */
export type TradingEngine = {
    address: '7yLvKp7HfX9uwtDrZckuit3eJZok49mbAy9uzfik8rbY'
    metadata: {
      name: 'tradingEngine'
      version: '0.1.0'
      spec: '0.1.0'
      description: 'Created with Anchor'
    }
    instructions: [
      {
        name: 'cancelOffer'
        discriminator: [92, 203, 223, 40, 92, 89, 53, 119]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'tokenConfig'
            writable: true
          },
          {
            name: 'offer'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
        ]
        args: [
          {
            name: 'offerId'
            type: 'u64'
          },
        ]
      },
      {
        name: 'cancelOrder'
        discriminator: [95, 129, 237, 240, 8, 49, 223, 132]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'tokenConfig'
            writable: true
          },
          {
            name: 'offer'
            writable: true
          },
          {
            name: 'order'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
        ]
        args: [
          {
            name: 'orderId'
            type: 'u64'
          },
        ]
      },
      {
        name: 'claimUnsettledOrder'
        discriminator: [73, 181, 4, 63, 148, 186, 0, 179]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'tokenConfig'
            writable: true
          },
          {
            name: 'offer'
            writable: true
          },
          {
            name: 'order'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
          {
            name: 'clock'
          },
        ]
        args: [
          {
            name: 'orderId'
            type: 'u64'
          },
        ]
      },
      {
        name: 'createConfig'
        discriminator: [201, 207, 243, 114, 75, 111, 47, 189]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
          {
            name: 'systemProgram'
          },
        ]
        args: [
          {
            name: 'feeWallet'
            type: 'pubkey'
          },
          {
            name: 'feeSettle'
            type: 'u8'
          },
          {
            name: 'feeCancel'
            type: 'u8'
          },
          {
            name: 'refReward'
            type: 'u8'
          },
          {
            name: 'xpReward'
            type: 'u8'
          },
        ]
      },
      {
        name: 'createOffer'
        discriminator: [237, 233, 192, 168, 248, 7, 249, 241]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'tokenConfig'
            writable: true
          },
          {
            name: 'offer'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
          {
            name: 'systemProgram'
          },
        ]
        args: [
          {
            name: 'tokenId'
            type: 'u64'
          },
          {
            name: 'pricePerToken'
            type: 'u64'
          },
          {
            name: 'amount'
            type: 'u64'
          },
          {
            name: 'offerType'
            type: {
              defined: {
                name: 'offerType'
              }
            }
          },
          {
            name: 'fillType'
            type: {
              defined: {
                name: 'offerFillType'
              }
            }
          },
        ]
      },
      {
        name: 'createOrder'
        discriminator: [141, 54, 37, 207, 237, 210, 250, 215]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'tokenConfig'
            writable: true
          },
          {
            name: 'offer'
            writable: true
          },
          {
            name: 'order'
            writable: true
          },
          {
            name: 'systemProgram'
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
        ]
        args: [
          {
            name: 'offerId'
            type: 'u64'
          },
          {
            name: 'amount'
            type: 'u64'
          },
        ]
      },
      {
        name: 'createTokenConfig'
        discriminator: [46, 100, 190, 101, 206, 230, 112, 68]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'tokenConfig'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
          {
            name: 'systemProgram'
          },
        ]
        args: [
          {
            name: 'tokenName'
            type: 'string'
          },
          {
            name: 'tokenLogo'
            type: 'string'
          },
          {
            name: 'tokenSymbol'
            type: 'string'
          },
          {
            name: 'website'
            type: {
              option: 'string'
            }
          },
          {
            name: 'twitter'
            type: {
              option: 'string'
            }
          },
        ]
      },
      {
        name: 'createUser'
        discriminator: [108, 227, 130, 130, 252, 109, 75, 218]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'user'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
          {
            name: 'systemProgram'
          },
        ]
        args: [
          {
            name: 'username'
            type: 'string'
          },
          {
            name: 'avatar'
            type: 'string'
          },
          {
            name: 'refBy'
            type: {
              option: 'pubkey'
            }
          },
        ]
      },
      {
        name: 'settleOrder'
        discriminator: [80, 74, 204, 34, 12, 183, 66, 66]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'tokenConfig'
            writable: true
          },
          {
            name: 'offer'
            writable: true
          },
          {
            name: 'order'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
          {
            name: 'clock'
          },
          {
            name: 'mintAccount'
            writable: true
          },
          {
            name: 'recipient'
          },
          {
            name: 'senderTokenAccount'
            writable: true
          },
          {
            name: 'recipientTokenAccount'
            writable: true
          },
          {
            name: 'tokenProgram'
          },
          {
            name: 'associatedTokenProgram'
          },
          {
            name: 'systemProgram'
          },
        ]
        args: [
          {
            name: 'orderId'
            type: 'u64'
          },
        ]
      },
      {
        name: 'updateConfig'
        discriminator: [29, 158, 252, 191, 10, 83, 219, 99]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
        ]
        args: [
          {
            name: 'feeWallet'
            type: {
              option: 'pubkey'
            }
          },
          {
            name: 'feeSettle'
            type: {
              option: 'u8'
            }
          },
          {
            name: 'feeCancel'
            type: {
              option: 'u8'
            }
          },
          {
            name: 'refReward'
            type: {
              option: 'u8'
            }
          },
          {
            name: 'xpReward'
            type: {
              option: 'u8'
            }
          },
        ]
      },
      {
        name: 'updateTokenConfig'
        discriminator: [231, 122, 181, 79, 255, 79, 144, 167]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'tokenConfig'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
        ]
        args: [
          {
            name: 'tokenId'
            type: 'u64'
          },
          {
            name: 'tokenName'
            type: {
              option: 'string'
            }
          },
          {
            name: 'tokenLogo'
            type: {
              option: 'string'
            }
          },
          {
            name: 'tokenSymbol'
            type: {
              option: 'string'
            }
          },
          {
            name: 'settleDuration'
            type: {
              option: 'i64'
            }
          },
          {
            name: 'tokenStatus'
            type: {
              option: {
                defined: {
                  name: 'tokenStatus'
                }
              }
            }
          },
          {
            name: 'programId'
            type: {
              option: 'pubkey'
            }
          },
          {
            name: 'website'
            type: {
              option: 'string'
            }
          },
          {
            name: 'twitter'
            type: {
              option: 'string'
            }
          },
        ]
      },
      {
        name: 'updateUser'
        discriminator: [9, 2, 160, 169, 118, 12, 207, 84]
        accounts: [
          {
            name: 'config'
            writable: true
          },
          {
            name: 'user'
            writable: true
          },
          {
            name: 'sender'
            writable: true
            signer: true
          },
        ]
        args: [
          {
            name: 'username'
            type: {
              option: 'string'
            }
          },
          {
            name: 'avatar'
            type: {
              option: 'string'
            }
          },
          {
            name: 'discordId'
            type: {
              option: 'u64'
            }
          },
          {
            name: 'discordName'
            type: {
              option: 'string'
            }
          },
        ]
      },
    ]
    accounts: [
      {
        name: 'config'
        discriminator: [155, 12, 170, 224, 30, 250, 204, 130]
      },
      {
        name: 'offer'
        discriminator: [215, 88, 60, 71, 170, 162, 73, 229]
      },
      {
        name: 'order'
        discriminator: [134, 173, 223, 185, 77, 86, 28, 51]
      },
      {
        name: 'tokenConfig'
        discriminator: [92, 73, 255, 43, 107, 51, 117, 101]
      },
      {
        name: 'user'
        discriminator: [159, 117, 95, 227, 239, 151, 58, 236]
      },
    ]
    errors: [
      {
        code: 6000
        name: 'feePercentTooHigh'
        msg: 'Percentage must be less than 100'
      },
      {
        code: 6001
        name: 'settleDurationTooShort'
        msg: 'Settle duration must be greater than 1 day'
      },
      {
        code: 6002
        name: 'tokenStatusInvalid'
        msg: 'Token status is invalid'
      },
      {
        code: 6003
        name: 'tokenProgramIdNotFound'
        msg: 'Token program id not found'
      },
      {
        code: 6004
        name: 'tokenStatusEnded'
        msg: 'Token is ended'
      },
      {
        code: 6005
        name: 'tokenProgramIdAlreadyExist'
        msg: 'Token program id is already added'
      },
      {
        code: 6006
        name: 'settleDurationNotFound'
        msg: 'Settle duration not found'
      },
      {
        code: 6007
        name: 'mintAccountNotProvided'
        msg: 'Mint Account is not provided'
      },
      {
        code: 6008
        name: 'offerTokenNotInitialized'
        msg: 'Offer token failed to initalize as it is not provided'
      },
      {
        code: 6009
        name: 'ownerTokenNotInitialized'
        msg: 'Offer token not initialized'
      },
      {
        code: 6010
        name: 'tokenProgramMissing'
        msg: 'Token program is missing'
      },
      {
        code: 6011
        name: 'recepientNotFound'
        msg: 'Recepient not found'
      },
      {
        code: 6012
        name: 'senderErr'
        msg: 'Sender not found'
      },
      {
        code: 6013
        name: 'recepientErr'
        msg: 'Recepient not found'
      },
      {
        code: 6014
        name: 'error'
        msg: 'Error found'
      },
    ]
    types: [
      {
        name: 'config'
        type: {
          kind: 'struct'
          fields: [
            {
              name: 'feeWallet'
              type: 'pubkey'
            },
            {
              name: 'feeSettle'
              type: 'u8'
            },
            {
              name: 'feeCancel'
              type: 'u8'
            },
            {
              name: 'refReward'
              type: 'u8'
            },
            {
              name: 'xpReward'
              type: 'u8'
            },
            {
              name: 'lastTokenId'
              type: 'u64'
            },
            {
              name: 'lastOfferId'
              type: 'u64'
            },
            {
              name: 'sender'
              type: 'pubkey'
            },
            {
              name: 'bump'
              type: 'u8'
            },
          ]
        }
      },
      {
        name: 'offer'
        type: {
          kind: 'struct'
          fields: [
            {
              name: 'id'
              type: 'u64'
            },
            {
              name: 'config'
              type: 'pubkey'
            },
            {
              name: 'tokenConfig'
              type: 'pubkey'
            },
            {
              name: 'tokenConfigId'
              type: 'u64'
            },
            {
              name: 'pricePerToken'
              type: 'u64'
            },
            {
              name: 'amount'
              type: 'u64'
            },
            {
              name: 'filledAmount'
              type: 'u64'
            },
            {
              name: 'offerType'
              type: {
                defined: {
                  name: 'offerType'
                }
              }
            },
            {
              name: 'fillType'
              type: {
                defined: {
                  name: 'offerFillType'
                }
              }
            },
            {
              name: 'status'
              type: {
                defined: {
                  name: 'offerStatus'
                }
              }
            },
            {
              name: 'createdAt'
              type: 'i64'
            },
            {
              name: 'exToken'
              type: 'pubkey'
            },
            {
              name: 'recipientToken'
              type: 'pubkey'
            },
            {
              name: 'orderCount'
              type: 'u64'
            },
            {
              name: 'settledOrderCount'
              type: 'u64'
            },
            {
              name: 'sender'
              type: 'pubkey'
            },
            {
              name: 'bump'
              type: 'u8'
            },
          ]
        }
      },
      {
        name: 'offerFillType'
        type: {
          kind: 'enum'
          variants: [
            {
              name: 'partial'
            },
            {
              name: 'single'
            },
          ]
        }
      },
      {
        name: 'offerStatus'
        type: {
          kind: 'enum'
          variants: [
            {
              name: 'open'
            },
            {
              name: 'settled'
            },
            {
              name: 'cancelled'
            },
          ]
        }
      },
      {
        name: 'offerType'
        type: {
          kind: 'enum'
          variants: [
            {
              name: 'buy'
            },
            {
              name: 'sell'
            },
          ]
        }
      },
      {
        name: 'order'
        type: {
          kind: 'struct'
          fields: [
            {
              name: 'id'
              type: 'u64'
            },
            {
              name: 'config'
              type: 'pubkey'
            },
            {
              name: 'tokenConfig'
              type: 'pubkey'
            },
            {
              name: 'tokenConfigId'
              type: 'u64'
            },
            {
              name: 'offer'
              type: 'pubkey'
            },
            {
              name: 'offerId'
              type: 'u64'
            },
            {
              name: 'pricePerToken'
              type: 'u64'
            },
            {
              name: 'amount'
              type: 'u64'
            },
            {
              name: 'orderType'
              type: {
                defined: {
                  name: 'orderType'
                }
              }
            },
            {
              name: 'status'
              type: {
                defined: {
                  name: 'orderStatus'
                }
              }
            },
            {
              name: 'exToken'
              type: 'pubkey'
            },
            {
              name: 'recipientToken'
              type: 'pubkey'
            },
            {
              name: 'createdAt'
              type: 'i64'
            },
            {
              name: 'sender'
              type: 'pubkey'
            },
            {
              name: 'bump'
              type: 'u8'
            },
          ]
        }
      },
      {
        name: 'orderStatus'
        type: {
          kind: 'enum'
          variants: [
            {
              name: 'pending'
            },
            {
              name: 'cancelled'
            },
            {
              name: 'completed'
            },
          ]
        }
      },
      {
        name: 'orderType'
        type: {
          kind: 'enum'
          variants: [
            {
              name: 'buy'
            },
            {
              name: 'sell'
            },
          ]
        }
      },
      {
        name: 'tokenConfig'
        type: {
          kind: 'struct'
          fields: [
            {
              name: 'id'
              type: 'u64'
            },
            {
              name: 'tokenName'
              type: 'string'
            },
            {
              name: 'tokenSymbol'
              type: 'string'
            },
            {
              name: 'tokenLogo'
              type: 'string'
            },
            {
              name: 'settleStarts'
              type: {
                option: 'i64'
              }
            },
            {
              name: 'settleDuration'
              type: {
                option: 'i64'
              }
            },
            {
              name: 'tokenStatus'
              type: {
                defined: {
                  name: 'tokenStatus'
                }
              }
            },
            {
              name: 'mintId'
              type: 'pubkey'
            },
            {
              name: 'website'
              type: {
                option: 'string'
              }
            },
            {
              name: 'twitter'
              type: {
                option: 'string'
              }
            },
            {
              name: 'sender'
              type: 'pubkey'
            },
            {
              name: 'bump'
              type: 'u8'
            },
          ]
        }
      },
      {
        name: 'tokenStatus'
        type: {
          kind: 'enum'
          variants: [
            {
              name: 'active'
            },
            {
              name: 'settle'
            },
            {
              name: 'ended'
            },
          ]
        }
      },
      {
        name: 'user'
        type: {
          kind: 'struct'
          fields: [
            {
              name: 'id'
              type: 'u64'
            },
            {
              name: 'username'
              type: 'string'
            },
            {
              name: 'avatar'
              type: 'string'
            },
            {
              name: 'discordName'
              type: {
                option: 'string'
              }
            },
            {
              name: 'discordId'
              type: {
                option: 'u64'
              }
            },
            {
              name: 'xp'
              type: 'u64'
            },
            {
              name: 'refBy'
              type: {
                option: 'pubkey'
              }
            },
            {
              name: 'sender'
              type: 'pubkey'
            },
            {
              name: 'bump'
              type: 'u8'
            },
          ]
        }
      },
    ]
  }
  