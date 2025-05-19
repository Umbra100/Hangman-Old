package finalproject.controller.exchangeHandlers;

import finalproject.controller.UserController;
import finalproject.model.gameRelated.User;
import finalproject.model.packets.exchanges.defineUser.DefineUserAction;
import finalproject.model.packets.exchanges.defineUser.DefineUserResponse;
import io.javalin.http.Context;

public class DefineUserHandler {
   UserController userController;

   public DefineUserHandler(UserController userController){
      this.userController = userController;
   }

   public void handleAction(Context ctx){
      DefineUserAction packet = ctx.bodyAsClass(DefineUserAction.class);
      User newUser = userController.createUser(packet.getUsername(), packet.getBrowserID());
      DefineUserResponse response = new DefineUserResponse()
         .setUserInfo(newUser);
      
      ctx.json(response);
   }
}
