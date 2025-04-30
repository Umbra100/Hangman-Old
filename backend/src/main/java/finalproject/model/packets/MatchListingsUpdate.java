package finalproject.model.packets;

import java.util.ArrayList;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonIgnore;

import finalproject.model.packets.baseClasses.MatchInfo;
import finalproject.model.packets.baseClasses.MatchSettings;
import finalproject.model.packets.baseClasses.ResponsePacket;

public class MatchListingsUpdate extends ResponsePacket {
   private ArrayList<MatchListing> listings;

   public MatchListingsUpdate(){
      super("match-listings-update", new WSResponse("match-listings-update"));
      this.listings = new ArrayList<MatchListing>();
   }

   public ArrayList<MatchListing> getListings() {
      return listings;
   }
   public MatchListingsUpdate setListings(ArrayList<MatchListing> listings) {
      this.listings = listings;
      return this;
   }

   @JsonIgnore
   public WSResponse getWSResponse(){
      return super.getBaseWsResponse();
   }
   @JsonIgnore
   public MatchListingsUpdate setWSResponse(WSResponse wsResponse){
      super.setBaseWSResponse(wsResponse);
      return this;
   }

   public static class MatchListing {
      private UUID matchID;
      private MatchInfo matchInfo;
      private MatchSettings matchSettings;

      public UUID getMatchID() {
         return matchID;
      }
      public MatchListing setMatchID(UUID matchID) {
         this.matchID = matchID;
         return this;
      }

      public MatchInfo getMatchInfo() {
         return matchInfo;
      }
      public MatchListing setMatchInfo(MatchInfo matchInfo) {
         this.matchInfo = matchInfo;
         return this;
      }

      public MatchSettings getMatchSettings() {
         return matchSettings;
      }
      public MatchListing setMatchSettings(MatchSettings matchSettings) {
         this.matchSettings = matchSettings;
         return this;
      }

      
   }
}
