package finalproject.model.packets.exchanges.multiplayer.rematch;

import finalproject.model.User;
import finalproject.model.packets.baseClasses.RequestPacket;

public class RematchRequest extends RequestPacket {
   private boolean wantsRematch;

   public RematchRequest(User sender){
      super("rematch", sender);
      this.wantsRematch = true;
   }

   public boolean isWantsRematch() {
      return wantsRematch;
   }
   public void setWantsRematch(boolean wantsRematch) {
      this.wantsRematch = wantsRematch;
   }
}
