package org.example.translation.resource;


import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.example.translation.model.TranslationRequest;
import org.example.translation.model.TranslationResponse;
import org.example.translation.service.TranslatorService;

@Path("/Translator")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public class TranslatorResource {
    private TranslatorService service = new TranslatorService();

    @POST
    @Path("/translate")
    public Response translate(TranslationRequest request){
        //tempo response
        String result = service.Translate(request.getText());
        TranslationResponse response = new TranslationResponse();
        response.setTanslatedText(result);
        return Response.ok(response).build();
    }
}
