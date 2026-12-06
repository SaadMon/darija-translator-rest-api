package org.example.translation.service;

public class TranslatorService {
    public String Translate(String text){

        //tempo impletention , later we gonna call GeminiClient
        GeminiClient geminiClient = new GeminiClient();
        return geminiClient.generate(text);
    }
}
