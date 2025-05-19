package finalproject.controller.web;

import finalproject.model.packets.baseClasses.ActionPacket;
import finalproject.model.packets.baseClasses.Packet;
import finalproject.model.packets.baseClasses.RequestPacket;

import io.javalin.Javalin;
import io.javalin.http.Context;
import io.javalin.http.staticfiles.Location;

import javax.swing.Action;

import finalproject.controller.Controller;
import finalproject.controller.UserController;
import finalproject.controller.exchangeHandlers.*;

public class WebController {
   Controller app;
   UserController userController;
   Javalin webApp;

   DefineUserHandler defineUserHandler;

   public WebController(Controller app){
      this.app = app;
      this.userController = this.app.getUserController();

      this.defineUserHandler = new DefineUserHandler(userController);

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
         Packet packet = ctx.bodyAsClass(Packet.class);
         if (packet.getType().equals("action")){
            handleActionPacket(ctx, packet);
         } else {
            handleRequestPacket(ctx);
         }
      });
   }

   private void handleActionPacket(Context ctx, Packet packet){
      switch (packet.getSubject()){
         case "define-user":
            defineUserHandler.handleAction(ctx);
            break;
         default:
            ctx.status(422);
            break;
      }
   }

   private void handleRequestPacket(Context ctx){
      RequestPacket packet = ctx.bodyAsClass(RequestPacket.class);
      switch (packet.getSubject()){
         default:
            ctx.status(422);
            break;
      }
   }
}
