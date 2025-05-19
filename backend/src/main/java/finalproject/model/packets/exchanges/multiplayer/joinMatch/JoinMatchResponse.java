package finalproject.model.packets.exchanges.multiplayer.joinMatch;

import finalproject.model.gameRelated.MatchInfo;
import finalproject.model.packets.baseClasses.ResponsePacket;

public class JoinMatchResponse extends ResponsePacket {
   private MatchInfo matchInfo;

   public JoinMatchResponse(){
      super("join-match", new WSResponse("ready-confirm"));
   }

   public MatchInfo getMatchInfo() {
      return matchInfo;
   }
   public JoinMatchResponse setMatchInfo(MatchInfo matchInfo) {
      this.matchInfo = matchInfo;
      return this;
   }
}
