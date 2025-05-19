package finalproject.model.packets.exchanges.multiplayer.hostMatch;

import finalproject.model.gameRelated.MatchSettings;
import finalproject.model.gameRelated.User;
import finalproject.model.packets.baseClasses.ActionPacket;

public class HostMatchAction extends ActionPacket {
   private MatchSettings matchSettings;

   public HostMatchAction(User sender){
      super("host-match", sender);
   }

   public MatchSettings getMatchSettings(){
      return this.matchSettings;
   }
   public HostMatchAction setMatchSettings(MatchSettings matchSettings){
      this.matchSettings = matchSettings;
      return this;
   }

   public User getSender(){
      return this.getBaseSender();
   }
   public HostMatchAction setSender(User sender){
      super.setBaseSender(sender);
      return this;
   }
}
