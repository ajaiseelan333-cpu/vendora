const { OpenAI } = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Helper to determine if we should use mock data (if API key is missing)
const useMockAI = () => !process.env.OPENAI_API_KEY;

const extractQuoteData = async (text) => {
    if (useMockAI()) {
        console.log("Using Mock AI for extractQuoteData");
        return {
            price: Math.floor(Math.random() * 20000) + 5000,
            deliveryTime: Math.floor(Math.random() * 30) + 7, // days
            extractedData: {
                paymentTerms: "Net 30",
                validity: "30 days",
                shippingCost: Math.floor(Math.random() * 500)
            }
        };
    }

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4",
            messages: [
                {
                    role: "system",
                    content: "You are an AI procurement assistant. Extract the total price, delivery time (in days as an integer), and other key terms (payment terms, validity, shipping cost) from the provided quote text. Return ONLY a JSON object with the following structure: { \"price\": number, \"deliveryTime\": number, \"extractedData\": { \"paymentTerms\": string, \"validity\": string, \"shippingCost\": number } }"
                },
                {
                    role: "user",
                    content: text
                }
            ],
            response_format: { type: "json_object" }
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("OpenAI Extraction Error:", error);
        throw new Error("Failed to extract data using AI");
    }
};

const compareQuotes = async (quotesData) => {
    if (useMockAI()) {
       console.log("Using Mock AI for compareQuotes");
       const bestQuote = quotesData[0]; // just pick first
       return {
           recommendedVendorId: bestQuote.vendorId,
           explanation: "Based on the simulated analysis, this vendor offers the best balance of price and delivery time.",
           rankings: quotesData.map((q, i) => ({
               vendorId: q.vendorId,
               rank: i + 1,
               score: Math.floor(Math.random() * 10) + 85
           }))
       };
    }

    try {
        const promptData = JSON.stringify(quotesData);
        const response = await openai.chat.completions.create({
            model: "gpt-4",
            messages: [
                {
                    role: "system",
                    content: "You are an AI procurement analyst. Compare the provided vendor quotes based on price, delivery time, and vendor ratings. Return a JSON object with your recommendation. Structure: { \"recommendedVendorId\": string, \"explanation\": string, \"rankings\": [ { \"vendorId\": string, \"rank\": number, \"score\": number } ] }"
                },
                {
                    role: "user",
                    content: `Compare these quotes and recommend the best: ${promptData}`
                }
            ],
            response_format: { type: "json_object" }
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("OpenAI Comparison Error:", error);
        throw new Error("Failed to compare quotes using AI");
    }
};

const generateInsights = async (spendingData) => {
    if (useMockAI()) {
        console.log("Using Mock AI for generateInsights");
        return {
            insights: [
                "You could save 12% by consolidating your hardware purchases with Apex Manufacturing.",
                "Delivery times from Global Tech Supplies have increased by an average of 4 days over the last quarter.",
                "Anomalous pricing detected in category 'Software Licenses' compared to historical averages."
            ],
            predictedTrend: "upward"
        };
    }
    
    // In a real app, we'd send aggregated historical data to OpenAI
    // For now, keeping it simple as we did with mocks
    return {
        insights: ["Real AI insights would be generated here based on provided data."],
        predictedTrend: "stable"
    };
};

const generateChatResponse = async (history) => {
    if (useMockAI()) {
        return "I am a simulated AI procurement assistant. How can I help you today? (Please provide an OPENAI_API_KEY to enable full conversational capabilities).";
    }

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4",
            messages: [
                { role: "system", content: "You are an intelligent procurement assistant for SmartProcure. Answer questions about vendors, RFQs, quotes, inventory, and finance." },
                ...history
            ]
        });
        return response.choices[0].message.content;
    } catch (error) {
        console.error("OpenAI Chat Error:", error);
        throw new Error("Failed to chat with AI");
    }
};

module.exports = {
    extractQuoteData,
    compareQuotes,
    generateInsights,
    generateChatResponse
};
