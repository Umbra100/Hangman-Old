package finalproject.model.packets.baseClasses;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import finalproject.model.gameRelated.User;

@JsonIgnoreProperties(ignoreUnknown = true)
public class ActionPacket extends Packet {
   private User sender;

   public ActionPacket(){
      super("action", "");
      this.sender = null;
   }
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
