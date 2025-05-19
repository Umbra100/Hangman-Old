package finalproject.model.packets;

import finalproject.model.User;
import finalproject.model.packets.baseClasses.ActionPacket;

public class DeleteUserAction extends ActionPacket {
   public DeleteUserAction(User sender){
      super("delete-user", sender);
   }
}
