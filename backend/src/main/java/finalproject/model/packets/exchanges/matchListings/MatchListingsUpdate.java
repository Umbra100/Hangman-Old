package finalproject.model.packets.exchanges.matchListings;

import java.util.ArrayList;

import com.fasterxml.jackson.annotation.JsonIgnore;

import finalproject.model.gameRelated.MatchInfo;
import finalproject.model.gameRelated.MatchSettings;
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
      private MatchInfo matchInfo;
      private MatchSettings matchSettings;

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
