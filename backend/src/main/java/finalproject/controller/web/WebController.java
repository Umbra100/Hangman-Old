package finalproject.controller.web;

import finalproject.model.packets.baseClasses.Packet;

import io.javalin.Javalin;
import io.javalin.http.Context;
import io.javalin.http.staticfiles.Location;
import io.javalin.community.ssl.SslPlugin;

import finalproject.controller.Controller;
import finalproject.controller.UserController;
import finalproject.controller.exchangeHandlers.*;

public class WebController {
   Controller app;
   UserController userController;
   Javalin webApp;

   DefineUserHandler defineUserHandler;
   WordHandler wordHandler;

   public WebController(Controller app){
      this.app = app;
      this.userController = this.app.getUserController();

      this.defineUserHandler = new DefineUserHandler(userController);
      this.wordHandler = new WordHandler();

      SslPlugin ssl = new SslPlugin(config -> {
         config.insecure = false;
         config.secure = true;
         config.securePort = 8888;
         //todo - research sni stuff
         config.sniHostCheck = false;
         config.pemFromClasspath("cert.pem", "key.pem", "hangman!!!12345");
      });

      System.out.println("Starting Javalin App...");
      this.webApp = Javalin.create(config -> {
         config.registerPlugin(ssl);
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
            handleRequestPacket(ctx, packet);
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

   private void handleRequestPacket(Context ctx, Packet packet){
      switch (packet.getSubject()){
         case "receive-word":
            wordHandler.handleRequestPacket(ctx);
            break;
         default:
            ctx.status(422);
            break;
      }
   }
}
