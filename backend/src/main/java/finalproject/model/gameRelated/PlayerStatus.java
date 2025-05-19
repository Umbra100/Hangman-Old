package finalproject.model.gameRelated;

import java.util.ArrayList;

public class PlayerStatus {
   private User player;
   private ArrayList<String> lettersGuessed;
   private int hintsUsed;
   private boolean guessedWord;
   private boolean playerLeft;

   public PlayerStatus() {
      this.lettersGuessed = new ArrayList<String>();
      this.hintsUsed = 0;
      this.guessedWord = false;
      this.playerLeft = false;
   }

   public PlayerStatus(User player) {
      this.player = player;
      this.lettersGuessed = new ArrayList<String>();
      this.hintsUsed = 0;
      this.guessedWord = false;
      this.playerLeft = false;
   }

   public User getPlayer() {
      return player;
   }

   public PlayerStatus setPlayer(User player) {
      this.player = player;
      return this;
   }

   public ArrayList<String> getLettersGuessed() {
      return lettersGuessed;
   }

   public PlayerStatus setLettersGuessed(ArrayList<String> lettersGuessed) {
      this.lettersGuessed = lettersGuessed;
      return this;
   }

   public int getHintsUsed() {
      return hintsUsed;
   }

   public PlayerStatus setHintsUsed(int hintsUsed) {
      this.hintsUsed = hintsUsed;
      return this;
   }

   public boolean hasGuessedWord() {
      return guessedWord;
   }

   public PlayerStatus setGuessedWord(boolean guessedWord) {
      this.guessedWord = guessedWord;
      return this;
   }

   public boolean hasPlayerLeft() {
      return playerLeft;
   }

   public PlayerStatus setPlayerLeft(boolean playerLeft) {
      this.playerLeft = playerLeft;
      return this;
   }
}
