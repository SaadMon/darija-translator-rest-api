//1- this class reponsile only for calling the external API and getting back text


package org.example.translation.service;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;

public class GeminiClient {

    private final Client client;

    public GeminiClient() {
        this.client = new Client();
    }

    /**
     * Send the prompt to Gemini and return the generated text.
     */
    public String generate(String text) {
        String prompt = "Translate the following English text to Moroccan Arabic Dialect (Darija). "
                + "Output only the translation, no explanation:\n\n" + text;
        GenerateContentResponse response =
                client.models.generateContent("gemini-3.1-flash-lite", prompt, null);
        return response.text(); // Extract the returned text
    }
}