package finalproject.model.packets.exchanges.multiplayer.readyConfirm;

import finalproject.model.packets.baseClasses.ResponsePacket;

public class ReadyConfirmResponse extends ResponsePacket {
   public ReadyConfirmResponse(){
      super("ready-confirm", new WSResponse("match-update"));
   }
}
