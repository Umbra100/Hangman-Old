package finalproject.controller;
import finalproject.controller.UserController.IDType;

import io.javalin.Javalin;
import io.javalin.http.Context;
import io.javalin.http.staticfiles.Location;

import finalproject.model.User;
import finalproject.model.packets.*;
import finalproject.model.packets.exchanges.defineUser.DefineUserAction;
import finalproject.model.packets.exchanges.defineUser.DefineUserResponse;

import java.util.UUID;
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
      
      createListeners();
   }

   private void createListeners(){
      webApp.post("/", (ctx) -> {

      });
      
   }

   private void closeUserEvent(Context ctx){
      UUID browserID = UUID.fromString(ctx.body());
      User targetUser = userController.getUser(browserID, IDType.BROWSER);
      
      userController.removeUser(targetUser);
   }

   private void defineUserEvent(Context ctx){
      DefineUserAction action = ctx.bodyAsClass(DefineUserAction.class);
      if (action.getSubject().equals("define-user")){
         User newUser = userController.createUser(action.getUsername(), action.getBrowserID());
         DefineUserResponse response = new DefineUserResponse()
            .setUserInfo(newUser);

         ctx.json(response);
      } else {
         ctx.status(422);
      }
   }
}
