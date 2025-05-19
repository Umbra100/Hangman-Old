package finalproject.model.packets.exchanges.matchUpdate;

import finalproject.model.gameRelated.MatchInfo;
import finalproject.model.gameRelated.PlayerStatus;
import finalproject.model.packets.baseClasses.ResponsePacket;

public class MatchUpdateResponse extends ResponsePacket {
   private MatchInfo matchInfo;
   private PlayerStatus playerOneStatus;
   private PlayerStatus playerTwoStatus;

   public MatchUpdateResponse(){
      super("match-update", new WSResponse("match-update"));
   }

   public MatchInfo getMatchInfo() {
      return matchInfo;
   }
   public MatchUpdateResponse setMatchInfo(MatchInfo matchInfo) {
      this.matchInfo = matchInfo;
      return this;
   }

   public PlayerStatus getPlayerOneStatus() {
      return playerOneStatus;
   }
   public MatchUpdateResponse setPlayerOneStatus(PlayerStatus playerOneStatus) {
      this.playerOneStatus = playerOneStatus;
      return this;
   }

   public PlayerStatus getPlayerTwoStatus() {
      return playerTwoStatus;
   }
   public MatchUpdateResponse setPlayerTwoStatus(PlayerStatus playerTwoStatus) {
      this.playerTwoStatus = playerTwoStatus;
      return this;
   }
}
