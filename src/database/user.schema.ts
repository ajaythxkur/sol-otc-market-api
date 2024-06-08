import mongoose, { Schema } from "mongoose";
const UserSchema = new Schema({
    discordId: { type: Number, default: null },
    discordName: { type: String, default: null },
    referredBy: { type: String, default: null },
    notification: { type: Boolean, default: false },
    solanaAddress: { type: String, default: null }
});

export const User = mongoose.model("users", UserSchema);
