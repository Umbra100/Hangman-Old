package finalproject.controller;

import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;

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
   }
}
