import "dotenv/config";
import ExpressError from './ExpressError.js';

const getOpenrouterAIAPIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: `${process.env.OPENROUTER_MODEL}`,
            input: message,
        }),
    };

    try {
        const response = await fetch("https://openrouter.ai/api/v1/responses", options);
        const data = await response.json();
        const reply = data.output[1].content[0].text;
        const reasoning = data.output[0].content[0].text;
        console.log(`Reply: ${reply}`);
        console.log(`Reason: ${reasoning}`);
        return reply;
    } catch(err) {
        throw new ExpressError(502, "The AI service is unavailable right now. Please try again shortly.");
    }
};

export default getOpenrouterAIAPIResponse;