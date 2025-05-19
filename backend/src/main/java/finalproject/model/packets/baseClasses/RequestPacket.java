package finalproject.model.packets.baseClasses;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import finalproject.model.gameRelated.User;

@JsonIgnoreProperties(ignoreUnknown = true)
public class RequestPacket extends Packet {
   @JsonProperty("sender")
   private User sender;

   public RequestPacket(String subject){
      super("request", subject);
      this.sender = null;
   }
   public RequestPacket(String subject, User sender){
      super("request", subject);
      this.sender = sender;
   }

   protected User getBaseSender() {
      return sender;
   }
   protected void setBaseSender(User sender) {
      this.sender = sender;
   }
}
