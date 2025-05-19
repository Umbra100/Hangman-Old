package finalproject.model.packets.exchanges.multiplayer.rematch;

import finalproject.model.gameRelated.User;
import finalproject.model.packets.baseClasses.RequestPacket;

public class RematchRequest extends RequestPacket {
   private boolean wantsRematch;

   public RematchRequest(User sender){
      super("rematch", sender);
      this.wantsRematch = true;
   }

   public boolean getWantsRematch() {
      return wantsRematch;
   }
   public void setWantsRematch(boolean wantsRematch) {
      this.wantsRematch = wantsRematch;
   }
}
