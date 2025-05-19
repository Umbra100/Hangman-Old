package finalproject.model.packets.exchanges.matchUpdate;

import finalproject.model.PlayerStatus;
import finalproject.model.User;
import finalproject.model.packets.baseClasses.ActionPacket;

public class MatchUpdateAction extends ActionPacket {
   private PlayerStatus playerStatus;

   public MatchUpdateAction(User sender){
      super("match-update", sender);
      this.playerStatus = new PlayerStatus();
   }

   public PlayerStatus getPlayerStatus() {
      return playerStatus;
   }

   public MatchUpdateAction setPlayerStatus(PlayerStatus playerStatus) {
      this.playerStatus = playerStatus;
      return this;
   }   
}
