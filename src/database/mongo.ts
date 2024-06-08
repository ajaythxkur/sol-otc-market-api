import mongoose from "mongoose";
(async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL!)
        console.log(`[mongo]: Connection has been established`)

    } catch (err: any) {
        console.log(`[mongo]: Error `, err.message)
    }
})()