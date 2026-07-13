import OpenAI from 'openai';

const grok = new OpenAI({
    // console.log(process.env.GROK_API);
    apiKey: process.env.GROK_API,
    baseURL: "https://api.x.ai/v1",
})

export default grok;