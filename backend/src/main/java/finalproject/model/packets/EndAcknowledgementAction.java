package finalproject.model.packets;

import finalproject.model.gameRelated.User;
import finalproject.model.packets.baseClasses.ActionPacket;

public class EndAcknowledgementAction extends ActionPacket {
   public EndAcknowledgementAction(User sender){
      super("end-acknowledgement", sender);
   }
}
