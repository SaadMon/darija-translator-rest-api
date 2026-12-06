package org.example.translation.model;

public class TranslationResponse {
    private String TanslatedText;

    public TranslationResponse(){}
    public TranslationResponse(String TranslatedText){
        this.TanslatedText=TranslatedText;
    }

    public String getTanslatedText() {
        return TanslatedText;
    }

    public void setTanslatedText(String tanslatedText) {
        TanslatedText = tanslatedText;
    }
}
