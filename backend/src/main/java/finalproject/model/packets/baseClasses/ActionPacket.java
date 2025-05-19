package finalproject.model.packets.baseClasses;

import finalproject.model.User;

public class ActionPacket extends Packet {
   private User sender;

   public ActionPacket(String subject, User sender){
      super("action", subject);
      this.sender = sender;
   }

   protected User getBaseSender() {
      return sender;
   }
   protected void setBaseSender(User sender) {
      this.sender = sender;
   }
}
