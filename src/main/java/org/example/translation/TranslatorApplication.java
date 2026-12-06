package org.example.translation;

import jakarta.ws.rs.ApplicationPath;
import org.glassfish.jersey.jackson.JacksonFeature;
import org.glassfish.jersey.server.ResourceConfig;

@ApplicationPath("/api")

public class TranslatorApplication extends ResourceConfig{
    public TranslatorApplication(){
        packages("org.example.translation");
        register(JacksonFeature.class);
    }
}




