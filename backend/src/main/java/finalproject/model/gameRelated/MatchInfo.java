package finalproject.model.gameRelated;

import java.util.UUID;

public class MatchInfo {
   private UUID matchID;
   private String status;
   private String word;
   private String[] hints;
   private User playerOne;
   private User playerTwo;

   public MatchInfo(){
      this.matchID = null;
      this.status = "";
      this.word = "";
      this.playerOne = null;
      this.playerTwo = null;
   }

   public UUID getMatchID() {
      return matchID;
   }
   public MatchInfo setMatchID(UUID matchID) {
      this.matchID = matchID;
      return this;
   }

   public String getStatus() {
      return status;
   }
   public MatchInfo setStatus(String status) {
      this.status = status;
      return this;
   }

   public String getWord() {
      return word;
   }
   public MatchInfo setWord(String word) {
      this.word = word;
      return this;
   }

   public String[] getHints() {
      return hints;
   }
   public MatchInfo setHints(String[] hints) {
      this.hints = hints;
      return this;
   }

   public User getPlayerOne() {
      return playerOne;
   }
   public MatchInfo setPlayerOne(User playerOne) {
      this.playerOne = playerOne;
      return this;
   }

   public User getPlayerTwo() {
      return playerTwo;
   }
   public MatchInfo setPlayerTwo(User playerTwo) {
      this.playerTwo = playerTwo;
      return this;
   }
}
