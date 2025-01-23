import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {

    if (isConnected) {
        console.log('MongoDB using existing connection');
        return;
    }

    if (!process.env.MONGO_URI) {
        throw new Error('MONGODB_URI environment variable is not defined');
    }

    try {
        const db = await mongoose.connect(process.env.MONGO_URI, {
            dbName: 'share_prompt',
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        isConnected = true;
        console.log('MongoDB connected');
    } catch (error) {
        console.log('MongoDB connection error', error);
    }
};