import { connectDB } from "@utils/database";
import Prompt from "@models/prompt";


export async function GET(req, context) {
    await connectDB();

    const params = await context.params;
    const id = params.id;

    try {
        const prompt = await Prompt.findById(id).populate('creator');

        if (!prompt) return new Response('Prompt not found', { status: 404 });

        return new Response(JSON.stringify(prompt), { status: 200 });
    } catch (error) {
        return new Response('Failed to fetch prompt: ' + error.message, { status: 500 });
    }
}


export async function PATCH(req, context) {
    await connectDB();
    const params = await context.params;
    const id = params.id;

    const { prompt, tag } = await req.json();
    try {
        
        const existingPrompt = await Prompt.findById(id);
        if (!existingPrompt) return new Response('Prompt not found', { status: 404 });

        existingPrompt.prompt = prompt;
        existingPrompt.tag = tag;
        await existingPrompt.save();

        return new Response(JSON.stringify(existingPrompt), { status: 200 });
    } catch (error) {
        return new Response('Failed to update prompt: ' + error.message, { status: 500 });
    }
}

export async function DELETE(request, context) {
    const params = await context.params;
    const id = params.id;

    try {
        await connectDB();
        const deletedPrompt = await Prompt.findByIdAndDelete(id);
        if (!deletedPrompt) return new Response('Prompt not found', { status: 404 });

        return new Response('Prompt deleted successfully', { status: 200 });
    } catch (error) {
        return new Response('Failed to delete prompt: ' + error.message, { status: 500 });
    }
};