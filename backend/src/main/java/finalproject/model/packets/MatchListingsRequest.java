package finalproject.model.packets;

import com.fasterxml.jackson.annotation.JsonIgnore;

import finalproject.model.packets.baseClasses.RequestPacket;
import finalproject.model.packets.baseClasses.User;

public class MatchListingsRequest extends RequestPacket {
   public MatchListingsRequest(User sender){
      super("match-listings", sender);
   }

   @JsonIgnore
   public User getSender(){
      return super.getBaseSender();
   }
   @JsonIgnore
   public MatchListingsRequest setSender(User sender){
      super.setBaseSender(sender);
      return this;
   }
}
