package finalproject.controller;

import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;

import finalproject.model.User;
import finalproject.model.packets.*;
public class WebController {
   Controller app;
   UserController userController;

   Javalin webApp;

   public WebController(Controller app){
      this.app = app;
      this.userController = this.app.getUserController();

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
         DefineUserAction action = ctx.bodyAsClass(DefineUserAction.class);
         if (action.getSubject().equals("define-user")){
            User newUser = userController.createUser(action.getUsername(), action.getBrowserID());
            DefineUserResponse response = new DefineUserResponse()
               .setUserInfo(newUser);

            ctx.json(response);
         } else {
            ctx.status(422);
         }
      });
   }
}
