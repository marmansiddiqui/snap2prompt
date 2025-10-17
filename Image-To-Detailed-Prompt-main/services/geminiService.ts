import { GoogleGenAI } from "@google/genai";

// FIX: Per coding guidelines, the API key must be obtained from process.env.API_KEY
// and used directly in the GoogleGenAI constructor. This change also resolves the
// error "Property 'env' does not exist on type 'ImportMeta'".
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            resolve(result.split(',')[1]);
        };
        reader.onerror = error => reject(error);
    });
};

export const generatePromptFromImage = async (
    base64ImageData: string,
    mimeType: string,
    systemPrompt: string
): Promise<string> => {
    try {
        const imagePart = {
            inlineData: {
                mimeType: mimeType,
                data: base64ImageData,
            },
        };

        const textPart = {
            text: "Describe the image based on your instructions.",
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
            config: {
                systemInstruction: systemPrompt,
            },
        });
        
        return response.text;

    } catch (error) {
        console.error("Error generating prompt from AI:", error);
        throw new Error("Failed to communicate with the AI model. Please check your API key and try again.");
    }
};