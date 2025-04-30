package finalproject.model.packets;

import finalproject.model.User;
import finalproject.model.packets.baseClasses.RequestPacket;

public class EndAcknowledgementAction extends RequestPacket {
   public EndAcknowledgementAction(User sender){
      super("end-acknowledgement", sender);
   }
}
