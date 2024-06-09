import { Request, Response } from "express";
import { User } from "../../database/user.schema";

const getOrSetUser = async (req: Request, res: Response) => {
    try {
        const address = req.params.address;
        let user = await User.findOne({ solanaAddress: address });
        if (!user) {
            const newUser = new User();
            newUser.solanaAddress = address;
            await newUser.save();
            user = newUser;
        }
        const data = {
            discordName: user.discordName,
            discordId: user.discordId,
            discordAvatar: user.discordId ? `https://cdn.discordapp.com/avatars/${user.discordId}/${user.discordAvatar}.png` : null,
            referredBy: user.referredBy,
            notification: user.notification,
            id: user.id
        }
        return res.status(200).json({ data });

    } catch (err: any) {
        return res.status(500).json({ error: err.message })
    }
}
const addDiscord = async (req: Request, res: Response) => {
    try {
        const address = req.params.address;
        const request = req.body;
        await User.findOneAndUpdate({ solanaAddress: address }, { discordId: request.discordId, discordName: request.discordName, discordAvatar:request.discordAvatar, notification: true });
        const user = await User.findOne({ solanaAddress: address })
        return res.status(200).json({ data: user });

    } catch (err: any) {
        return res.status(500).json({ error: err.message })
    }
}
const removeDiscord = async(req: Request, res: Response) => {
    try {
        const id = req.params.id;
        await User.findByIdAndUpdate(id, { discordId: null, discordName: null, discordAvatar: null, notification: false });
        return res.status(200).json({ data: "success" });

    } catch (err: any) {
        return res.status(500).json({ error: err.message })
    }
}
export default {
    getOrSetUser,
    addDiscord,
    removeDiscord
}