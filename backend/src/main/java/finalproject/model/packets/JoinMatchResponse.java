package finalproject.model.packets;

import java.util.UUID;

import finalproject.model.packets.baseClasses.MatchInfo;
import finalproject.model.packets.baseClasses.ResponsePacket;

public class JoinMatchResponse extends ResponsePacket {
   private UUID matchID;
   private MatchInfo matchInfo;

   public JoinMatchResponse(){
      super("join-match", new WSResponse("match-update"));
   }

   public UUID getMatchID() {
      return matchID;
   }
   public JoinMatchResponse setMatchID(UUID matchID) {
      this.matchID = matchID;
      return this;
   }

   public MatchInfo getMatchInfo() {
      return matchInfo;
   }
   public JoinMatchResponse setMatchInfo(MatchInfo matchInfo) {
      this.matchInfo = matchInfo;
      return this;
   }
}
