package finalproject.controller;

import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;

import java.util.UUID;

import com.fasterxml.jackson.databind.ObjectMapper;

import finalproject.model.User;
import finalproject.model.packets.DefineUserResponse;
public class WebController {
   Javalin webApp;

   public WebController(){
      System.out.println("Starting Javalin App...");
      this.webApp = Javalin.create(config -> {
         config.staticFiles.add(staticFiles -> {
            staticFiles.location = Location.CLASSPATH;
            staticFiles.directory = "public/";
            staticFiles.hostedPath = "/";
         });
      })
         .start(8888);
      
      webApp.post("/define-user", ctx -> {
         DefineUserResponse response = new DefineUserResponse()
            .setUserInfo(new User("Umbra", UUID.randomUUID().toString()));

         ObjectMapper mapper = new ObjectMapper();
         String test = mapper.writeValueAsString(response);

         System.out.println(test);
      });
   }
}
