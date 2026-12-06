package org.example.translation.resource;


import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.example.translation.model.TranslationRequest;
import org.example.translation.model.TranslationResponse;

@Path("/Translator")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public class TranslatorResource {

    @POST
    @Path("/translate")
    public Response translate(TranslationRequest request){
        //tempo response
        TranslationResponse result = new TranslationResponse("TEST : " + request.getText());
        return Response.ok(result).build();
    }
}
