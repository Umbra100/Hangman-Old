package finalproject.model.packets.baseClasses;

public class MatchSettings {
   private int maxPlayers;
   private String difficulty;
   private int numberOfChances;
   private int numberOfHints;

   public MatchSettings(){
      this.maxPlayers = 0;
      this.difficulty = "";
      this.numberOfChances = 0;
      this.numberOfHints = 0;
   }

   public int getMaxPlayers() {
      return maxPlayers;
   }
   public MatchSettings setMaxPlayers(int maxPlayers) {
      this.maxPlayers = maxPlayers;
      return this;
   }

   public String getDifficulty() {
      return difficulty;
   }
   public MatchSettings setDifficulty(String difficulty) {
      this.difficulty = difficulty;
      return this;
   }

   public int getNumberOfChances() {
      return numberOfChances;
   }
   public MatchSettings setNumberOfChances(int numberOfChances) {
      this.numberOfChances = numberOfChances;
      return this;
   }

   public int getNumberOfHints() {
      return numberOfHints;
   }
   public MatchSettings setNumberOfHints(int numberOfHints) {
      this.numberOfHints = numberOfHints;
      return this;
   }
}
