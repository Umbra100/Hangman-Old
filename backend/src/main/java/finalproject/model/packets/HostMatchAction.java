package finalproject.model.packets;

import finalproject.model.packets.baseClasses.ActionPacket;
import finalproject.model.packets.baseClasses.MatchSettings;
import finalproject.model.packets.baseClasses.User;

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
