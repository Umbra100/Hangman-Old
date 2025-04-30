package finalproject.model.packets;

import java.util.UUID;

import finalproject.model.packets.baseClasses.ActionPacket;
import finalproject.model.packets.baseClasses.MatchInfo;
import finalproject.model.packets.baseClasses.User;

public class JoinMatchAction extends ActionPacket {
   private UUID matchID;
   private MatchInfo selectedMatch;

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

   public MatchInfo getSelectedMatch() {
      return selectedMatch;
   }
   public JoinMatchAction setSelectedMatch(MatchInfo selectedMatch) {
      this.selectedMatch = selectedMatch;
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
