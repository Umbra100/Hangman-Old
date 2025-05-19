package finalproject.model.packets.exchanges.matchListings;

import com.fasterxml.jackson.annotation.JsonIgnore;

import finalproject.model.gameRelated.User;
import finalproject.model.packets.baseClasses.RequestPacket;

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
