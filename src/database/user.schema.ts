import mongoose from 'mongoose'
const UserSchema = new mongoose.Schema(
  {
    solanaAddress: {
      type: String,
      unique: true,
      required: true,
    },
    discordId: {
      type: String,
      default: null,
    },
    discordName: {
      type: String,
      default: null,
    },
    discordAvatar: {
      type: String,
      default: null,
    },
    referredBy: {
      type: String,
      default: null,
    },
    notification: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

const User = mongoose.models.users || mongoose.model('users', UserSchema)
export default User
