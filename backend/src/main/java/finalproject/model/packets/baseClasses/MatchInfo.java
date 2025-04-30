package finalproject.model.packets.baseClasses;

public class MatchInfo {
   private String status;
   private String word;
   private String[] hints;
   private User playerOne;
   private User playerTwo;

   public MatchInfo(){
      this.status = "";
      this.word = "";
      this.playerOne = null;
      this.playerTwo = null;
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
