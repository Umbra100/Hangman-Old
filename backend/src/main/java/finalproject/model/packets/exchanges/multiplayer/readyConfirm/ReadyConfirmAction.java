package finalproject.model.packets.exchanges.multiplayer.readyConfirm;

import finalproject.model.gameRelated.User;
import finalproject.model.packets.baseClasses.ActionPacket;

public class ReadyConfirmAction extends ActionPacket {
   public ReadyConfirmAction(User sender){
      super("ready-confirm", sender);
   }

   public User getSender(){
      return this.getBaseSender();
   }
   public ReadyConfirmAction setSender(User sender){
      super.setBaseSender(sender);
      return this;
   }
}
