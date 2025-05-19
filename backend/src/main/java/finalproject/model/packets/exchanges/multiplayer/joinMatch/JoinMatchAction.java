package finalproject.model.packets.exchanges.multiplayer.joinMatch;

import finalproject.model.MatchInfo;
import finalproject.model.User;
import finalproject.model.packets.baseClasses.ActionPacket;

public class JoinMatchAction extends ActionPacket {
   private MatchInfo matchInfo;

   public JoinMatchAction(User sender){
      super("join-match", sender);
   }

   public MatchInfo getMatchInfo() {
      return matchInfo;
   }
   public JoinMatchAction setMatchInfo(MatchInfo selectedMatch) {
      this.matchInfo = selectedMatch;
      return this;
   }

   public User getSender(){
      return this.getBaseSender();
   }
   public JoinMatchAction setSender(User sender){
      super.setBaseSender(sender);
      return this;
   }
}
