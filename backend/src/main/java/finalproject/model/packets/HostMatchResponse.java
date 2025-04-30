package finalproject.model.packets;

import finalproject.model.packets.baseClasses.ResponsePacket;

import com.fasterxml.jackson.annotation.JsonIgnore;

import finalproject.model.packets.baseClasses.MatchInfo;

public class HostMatchResponse extends ResponsePacket {
   private String status;
   private MatchInfo matchInfo;

   public HostMatchResponse(){
      super("host-match", new WSResponse("host-match"));
      this.status = "";
   }

   public String getStatus() {
      return status;
   }
   public HostMatchResponse setStatus(String status) {
      this.status = status;
      return this;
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
