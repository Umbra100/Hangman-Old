package finalproject.model.packets;

import java.util.UUID;

import finalproject.model.MatchInfo;
import finalproject.model.User;
import finalproject.model.packets.baseClasses.ActionPacket;

public class JoinMatchAction extends ActionPacket {
   private UUID matchID;
   private MatchInfo matchInfo;

   public JoinMatchAction(User sender){
      super("join-match", sender);
   }

   public UUID getMatchID() {
      return matchID;
   }
   public JoinMatchAction setMatchID(UUID matchID) {
      this.matchID = matchID;
      return this;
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
