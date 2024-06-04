/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/trading_engine.json`.
 */
export type TradingEngine = {
  "address": "JDBWDYaNGFFNDTUbFycAAzpqoSeDJNnecqctoAGqB8M6",
  "metadata": {
    "name": "tradingEngine",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "claimByOffer",
      "discriminator": [
        102,
        253,
        235,
        130,
        45,
        76,
        168,
        157
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "clock"
        },
        {
          "name": "offer",
          "writable": true
        },
        {
          "name": "order",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "mint"
        },
        {
          "name": "feeTokenAccount",
          "writable": true
        },
        {
          "name": "depositTokenAccount",
          "writable": true
        },
        {
          "name": "escrowTokenAccount",
          "writable": true
        },
        {
          "name": "orderEscrowTokenAccount",
          "writable": true
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": [
        {
          "name": "orderId",
          "type": "u64"
        }
      ]
    },
    {
      "name": "claimByOrder",
      "discriminator": [
        61,
        21,
        215,
        158,
        204,
        217,
        21,
        226
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "clock"
        },
        {
          "name": "offer",
          "writable": true
        },
        {
          "name": "order",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "mint"
        },
        {
          "name": "feeTokenAccount",
          "writable": true
        },
        {
          "name": "depositTokenAccount",
          "writable": true
        },
        {
          "name": "escrowTokenAccount",
          "writable": true
        },
        {
          "name": "offerEscrowTokenAccount",
          "writable": true
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": [
        {
          "name": "orderId",
          "type": "u64"
        }
      ]
    },
    {
      "name": "createConfig",
      "discriminator": [
        201,
        207,
        243,
        114,
        75,
        111,
        47,
        189
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram"
        }
      ],
      "args": [
        {
          "name": "feeSettle",
          "type": "u64"
        },
        {
          "name": "feeCancel",
          "type": "u64"
        },
        {
          "name": "refBonus",
          "type": "u64"
        },
        {
          "name": "feeWallet",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "createOffer",
      "discriminator": [
        237,
        233,
        192,
        168,
        248,
        7,
        249,
        241
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "offer",
          "writable": true
        },
        {
          "name": "mint"
        },
        {
          "name": "depositTokenAccount",
          "writable": true
        },
        {
          "name": "escrowTokenAccount",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram"
        },
        {
          "name": "clock"
        }
      ],
      "args": [
        {
          "name": "tokenId",
          "type": "u64"
        },
        {
          "name": "pricePerToken",
          "type": "u64"
        },
        {
          "name": "amount",
          "type": "u64"
        },
        {
          "name": "offerType",
          "type": {
            "defined": {
              "name": "offerType"
            }
          }
        },
        {
          "name": "fillType",
          "type": {
            "defined": {
              "name": "fillType"
            }
          }
        },
        {
          "name": "markPrice",
          "type": "f32"
        }
      ]
    },
    {
      "name": "createOrder",
      "discriminator": [
        141,
        54,
        37,
        207,
        237,
        210,
        250,
        215
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "offer",
          "writable": true
        },
        {
          "name": "order",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram"
        },
        {
          "name": "mint"
        },
        {
          "name": "depositTokenAccount",
          "writable": true
        },
        {
          "name": "escrowTokenAccount",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": [
        {
          "name": "offerId",
          "type": "u64"
        },
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "createTokenConfig",
      "discriminator": [
        46,
        100,
        190,
        101,
        206,
        230,
        112,
        68
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram"
        }
      ],
      "args": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "logo",
          "type": "string"
        },
        {
          "name": "symbol",
          "type": "string"
        },
        {
          "name": "website",
          "type": {
            "option": "string"
          }
        },
        {
          "name": "twitter",
          "type": {
            "option": "string"
          }
        }
      ]
    },
    {
      "name": "revokeOffer",
      "discriminator": [
        248,
        93,
        83,
        25,
        45,
        66,
        150,
        134
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "offer",
          "writable": true
        },
        {
          "name": "mint"
        },
        {
          "name": "feeTokenAccount",
          "writable": true
        },
        {
          "name": "depositTokenAccount",
          "writable": true
        },
        {
          "name": "escrowTokenAccount",
          "writable": true
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        }
      ],
      "args": [
        {
          "name": "offerId",
          "type": "u64"
        }
      ]
    },
    {
      "name": "revokeOrder",
      "discriminator": [
        171,
        238,
        34,
        107,
        234,
        169,
        250,
        111
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "offer",
          "writable": true
        },
        {
          "name": "order",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "mint"
        },
        {
          "name": "feeTokenAccount",
          "writable": true
        },
        {
          "name": "depositTokenAccount",
          "writable": true
        },
        {
          "name": "escrowTokenAccount",
          "writable": true
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": [
        {
          "name": "orderId",
          "type": "u64"
        }
      ]
    },
    {
      "name": "settleByOffer",
      "discriminator": [
        176,
        103,
        130,
        97,
        34,
        36,
        244,
        42
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "offer",
          "writable": true
        },
        {
          "name": "order",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenMint"
        },
        {
          "name": "mint"
        },
        {
          "name": "feeTokenAccount",
          "writable": true
        },
        {
          "name": "depositTokenAccount",
          "writable": true
        },
        {
          "name": "escrowTokenAccount",
          "writable": true
        },
        {
          "name": "orderDepositTokenAccount",
          "writable": true
        },
        {
          "name": "orderEscrowTokenAccount",
          "writable": true
        },
        {
          "name": "configWithdrawTokenAccount",
          "writable": true
        },
        {
          "name": "configDepositTokenAccount",
          "writable": true
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": [
        {
          "name": "orderId",
          "type": "u64"
        }
      ]
    },
    {
      "name": "settleByOrder",
      "discriminator": [
        141,
        238,
        13,
        182,
        78,
        43,
        166,
        168
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "clock"
        },
        {
          "name": "offer",
          "writable": true
        },
        {
          "name": "order",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenMint"
        },
        {
          "name": "mint"
        },
        {
          "name": "feeTokenAccount",
          "writable": true
        },
        {
          "name": "depositTokenAccount",
          "writable": true
        },
        {
          "name": "escrowTokenAccount",
          "writable": true
        },
        {
          "name": "offerDepositTokenAccount",
          "writable": true
        },
        {
          "name": "offerEscrowTokenAccount",
          "writable": true
        },
        {
          "name": "configWithdrawTokenAccount",
          "writable": true
        },
        {
          "name": "configDepositTokenAccount",
          "writable": true
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": [
        {
          "name": "orderId",
          "type": "u64"
        }
      ]
    },
    {
      "name": "updateConfig",
      "discriminator": [
        29,
        158,
        252,
        191,
        10,
        83,
        219,
        99
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        }
      ],
      "args": [
        {
          "name": "feeSettle",
          "type": {
            "option": "u64"
          }
        },
        {
          "name": "feeCancel",
          "type": {
            "option": "u64"
          }
        },
        {
          "name": "refBonus",
          "type": {
            "option": "u64"
          }
        },
        {
          "name": "feeWallet",
          "type": {
            "option": "pubkey"
          }
        }
      ]
    },
    {
      "name": "updateTokenConfig",
      "discriminator": [
        231,
        122,
        181,
        79,
        255,
        79,
        144,
        167
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true
        },
        {
          "name": "tokenConfig",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "clock"
        }
      ],
      "args": [
        {
          "name": "tokenId",
          "type": "u64"
        },
        {
          "name": "name",
          "type": {
            "option": "string"
          }
        },
        {
          "name": "logo",
          "type": {
            "option": "string"
          }
        },
        {
          "name": "symbol",
          "type": {
            "option": "string"
          }
        },
        {
          "name": "settleDuration",
          "type": {
            "option": "i64"
          }
        },
        {
          "name": "status",
          "type": {
            "option": {
              "defined": {
                "name": "tokenConfigStatus"
              }
            }
          }
        },
        {
          "name": "token",
          "type": {
            "option": "pubkey"
          }
        },
        {
          "name": "website",
          "type": {
            "option": "string"
          }
        },
        {
          "name": "twitter",
          "type": {
            "option": "string"
          }
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "config",
      "discriminator": [
        155,
        12,
        170,
        224,
        30,
        250,
        204,
        130
      ]
    },
    {
      "name": "offer",
      "discriminator": [
        215,
        88,
        60,
        71,
        170,
        162,
        73,
        229
      ]
    },
    {
      "name": "order",
      "discriminator": [
        134,
        173,
        223,
        185,
        77,
        86,
        28,
        51
      ]
    },
    {
      "name": "tokenConfig",
      "discriminator": [
        92,
        73,
        255,
        43,
        107,
        51,
        117,
        101
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "feeSettleTooHigh",
      "msg": "Settle fee is too high"
    },
    {
      "code": 6001,
      "name": "feeCancelTooHigh",
      "msg": "Cancel fee is too high"
    },
    {
      "code": 6002,
      "name": "refBonusTooHigh",
      "msg": "Referral bonus is too high"
    },
    {
      "code": 6003,
      "name": "tokenAlreadyInitialized",
      "msg": "Token is already initialize"
    },
    {
      "code": 6004,
      "name": "tokenAlreadyEnded",
      "msg": "Token status already ended"
    },
    {
      "code": 6005,
      "name": "settleDurationRequired",
      "msg": "Settle duration is required"
    },
    {
      "code": 6006,
      "name": "tokenNotInitialized",
      "msg": "Token is not initialized"
    },
    {
      "code": 6007,
      "name": "tokenSettleNotStarted",
      "msg": "Token settle is not started"
    },
    {
      "code": 6008,
      "name": "tokenSettleNotEnded",
      "msg": "Token settle not ended"
    },
    {
      "code": 6009,
      "name": "tokenConfigMismatch",
      "msg": "Token and config mismatch"
    },
    {
      "code": 6010,
      "name": "invalidAmount",
      "msg": "Amount must be greater than zero"
    },
    {
      "code": 6011,
      "name": "err",
      "msg": "err"
    }
  ],
  "types": [
    {
      "name": "config",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "tokenCount",
            "type": "u64"
          },
          {
            "name": "offerCount",
            "type": "u64"
          },
          {
            "name": "feeSettle",
            "type": "u64"
          },
          {
            "name": "feeCancel",
            "type": "u64"
          },
          {
            "name": "refBonus",
            "type": "u64"
          },
          {
            "name": "feeWallet",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "fillType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "partial"
          },
          {
            "name": "single"
          }
        ]
      }
    },
    {
      "name": "offer",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "config",
            "type": "pubkey"
          },
          {
            "name": "tokenConfig",
            "type": "pubkey"
          },
          {
            "name": "tokenId",
            "type": "u64"
          },
          {
            "name": "createdAt",
            "type": "i64"
          },
          {
            "name": "id",
            "type": "u64"
          },
          {
            "name": "markPrice",
            "type": "f32"
          },
          {
            "name": "pricePerToken",
            "type": "u64"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "filledAmount",
            "type": "u64"
          },
          {
            "name": "exToken",
            "type": "pubkey"
          },
          {
            "name": "escrowTokenAccount",
            "type": "pubkey"
          },
          {
            "name": "orderCount",
            "type": "u64"
          },
          {
            "name": "settleCount",
            "type": "u64"
          },
          {
            "name": "offerType",
            "type": {
              "defined": {
                "name": "offerType"
              }
            }
          },
          {
            "name": "fillType",
            "type": {
              "defined": {
                "name": "fillType"
              }
            }
          },
          {
            "name": "status",
            "type": {
              "defined": {
                "name": "offerStatus"
              }
            }
          },
          {
            "name": "txhash",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "offerStatus",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "open"
          },
          {
            "name": "settled"
          },
          {
            "name": "cancelled"
          }
        ]
      }
    },
    {
      "name": "offerType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "buy"
          },
          {
            "name": "sell"
          }
        ]
      }
    },
    {
      "name": "order",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "config",
            "type": "pubkey"
          },
          {
            "name": "tokenConfig",
            "type": "pubkey"
          },
          {
            "name": "tokenId",
            "type": "u64"
          },
          {
            "name": "offer",
            "type": "pubkey"
          },
          {
            "name": "offerId",
            "type": "u64"
          },
          {
            "name": "createdAt",
            "type": "i64"
          },
          {
            "name": "id",
            "type": "u64"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "escrowTokenAccount",
            "type": "pubkey"
          },
          {
            "name": "orderType",
            "type": {
              "defined": {
                "name": "orderType"
              }
            }
          },
          {
            "name": "status",
            "type": {
              "defined": {
                "name": "orderStatus"
              }
            }
          },
          {
            "name": "txhash",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "orderStatus",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "pending"
          },
          {
            "name": "completed"
          },
          {
            "name": "cancelled"
          },
          {
            "name": "unclaimed"
          },
          {
            "name": "claimed"
          }
        ]
      }
    },
    {
      "name": "orderType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "buy"
          },
          {
            "name": "sell"
          }
        ]
      }
    },
    {
      "name": "tokenConfig",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "config",
            "type": "pubkey"
          },
          {
            "name": "id",
            "type": "u64"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "logo",
            "type": "string"
          },
          {
            "name": "status",
            "type": {
              "defined": {
                "name": "tokenConfigStatus"
              }
            }
          },
          {
            "name": "settleStarts",
            "type": {
              "option": "i64"
            }
          },
          {
            "name": "settleDuration",
            "type": {
              "option": "i64"
            }
          },
          {
            "name": "settleEnds",
            "type": {
              "option": "i64"
            }
          },
          {
            "name": "token",
            "type": "pubkey"
          },
          {
            "name": "website",
            "type": {
              "option": "string"
            }
          },
          {
            "name": "twitter",
            "type": {
              "option": "string"
            }
          }
        ]
      }
    },
    {
      "name": "tokenConfigStatus",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "active"
          },
          {
            "name": "settle"
          },
          {
            "name": "ended"
          }
        ]
      }
    }
  ]
};
