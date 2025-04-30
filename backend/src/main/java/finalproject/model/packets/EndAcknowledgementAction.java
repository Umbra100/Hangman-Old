package finalproject.model.packets;

import finalproject.model.packets.baseClasses.RequestPacket;
import finalproject.model.packets.baseClasses.User;

public class EndAcknowledgementAction extends RequestPacket {
   public EndAcknowledgementAction(User sender){
      super("end-acknowledgement", sender);
   }
}
