package finalproject.controller.exchangeHandlers;

import finalproject.controller.UserController;
import finalproject.model.User;

import finalproject.model.packets.exchanges.defineUser.DefineUserAction;
import finalproject.model.packets.exchanges.defineUser.DefineUserResponse;
import io.javalin.http.Context;

public class DefineUserHandler {
   UserController userController;

   public DefineUserHandler(UserController userController){
      this.userController = userController;
   }

   public void handleAction(Context ctx, DefineUserAction packet){
      User newUser = userController.createUser(packet.getUsername(), packet.getBrowserID());
      DefineUserResponse response = new DefineUserResponse()
         .setUserInfo(newUser);
      
      ctx.json(response);
   }
}



   // private void closeUserEvent(Context ctx){
   //    UUID browserID = UUID.fromString(ctx.body());
   //    User targetUser = userController.getUser(browserID, IDType.BROWSER);
      
   //    userController.removeUser(targetUser);
   // }

   // private void defineUserEvent(Context ctx){
   //    DefineUserAction action = ctx.bodyAsClass(DefineUserAction.class);
   //    if (action.getSubject().equals("define-user")){
   //       User newUser = userController.createUser(action.getUsername(), action.getBrowserID());
   //       DefineUserResponse response = new DefineUserResponse()
   //          .setUserInfo(newUser);

   //       ctx.json(response);
   //    } else {
   //       ctx.status(422);
   //    }
   // }
