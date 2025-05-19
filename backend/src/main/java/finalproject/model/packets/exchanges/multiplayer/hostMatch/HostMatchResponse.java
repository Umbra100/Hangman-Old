package finalproject.model.packets.exchanges.multiplayer.hostMatch;

import finalproject.model.gameRelated.MatchInfo;
import finalproject.model.packets.baseClasses.ResponsePacket;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class HostMatchResponse extends ResponsePacket {
   private MatchInfo matchInfo;

   public HostMatchResponse(){
      super("host-match", new WSResponse("ready-confirm"));
   }

   public MatchInfo getMatchInfo(){
      return this.matchInfo;
   }
   public HostMatchResponse setMatchInfo(MatchInfo matchInfo){
      this.matchInfo = matchInfo;
      return this;
   }

   @JsonIgnore
   public WSResponse getWSResponse(){
      return super.getBaseWsResponse();
   }
   @JsonIgnore
   public HostMatchResponse setWSResponse(WSResponse wsResponse){
      super.setBaseWSResponse(wsResponse);
      return this;
   }
}
