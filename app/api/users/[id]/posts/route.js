import { connectDB } from "@utils/database";
import Prompt from "@models/prompt";

export async function GET(req, context) {
    await connectDB();

    const params = await context.params;
    const id = params.id;

    try {
        const prompts = await Prompt.find({ creator: id }).populate("creator");
        return new Response(JSON.stringify(prompts), { status: 200 });
    } catch (error) {
        return new Response("Failed to fetch prompts created by user", { status: 500 });
    }
}
