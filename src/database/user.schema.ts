import mongoose, { Schema } from "mongoose";
const UserSchema = new Schema({
    solanaAddress: { type: String, default: null },
    discordId: { type: String, default: null },
    discordName: { type: String, default: null },
    discordAvatar: { type: String, default: null},
    referredBy: { type: String, default: null },
    notification: { type: Boolean, default: false },
});

export const User = mongoose.model("users", UserSchema);
