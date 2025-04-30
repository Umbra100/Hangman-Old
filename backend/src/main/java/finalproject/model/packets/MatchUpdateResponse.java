package finalproject.model.packets;

import java.util.ArrayList;
import java.util.UUID;

import finalproject.model.packets.baseClasses.MatchInfo;
import finalproject.model.packets.baseClasses.ResponsePacket;
import finalproject.model.packets.baseClasses.User;

public class MatchUpdateResponse extends ResponsePacket {
   private UUID matchID;
   private MatchInfo matchInfo;
   private PlayerStatus playerOneStatus;
   private PlayerStatus playerTwoStatus;

   public MatchUpdateResponse(){
      super("match-update", new WSResponse("match-update"));
   }

   public UUID getMatchID() {
      return matchID;
   }
   public MatchUpdateResponse setMatchID(UUID matchID) {
      this.matchID = matchID;
      return this;
   }

   public MatchInfo getMatchInfo() {
      return matchInfo;
   }
   public MatchUpdateResponse setMatchInfo(MatchInfo matchInfo) {
      this.matchInfo = matchInfo;
      return this;
   }

   public PlayerStatus getPlayerOneStatus() {
      return playerOneStatus;
   }
   public MatchUpdateResponse setPlayerOneStatus(PlayerStatus playerOneStatus) {
      this.playerOneStatus = playerOneStatus;
      return this;
   }

   public PlayerStatus getPlayerTwoStatus() {
      return playerTwoStatus;
   }
   public MatchUpdateResponse setPlayerTwoStatus(PlayerStatus playerTwoStatus) {
      this.playerTwoStatus = playerTwoStatus;
      return this;
   }

   public static class PlayerStatus {
      private User player;
      private ArrayList<String> lettersGuessed;
      private int hintsUsed;
      private boolean guessedWord;

      public PlayerStatus(){
         this.lettersGuessed = new ArrayList<String>();
         this.hintsUsed = 0;
         this.guessedWord = false;
      }
      public PlayerStatus(User player){
         this.player = player;
         this.lettersGuessed = new ArrayList<String>();
         this.hintsUsed = 0;
         this.guessedWord = false;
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

      public boolean isGuessedWord() {
         return guessedWord;
      }
      public PlayerStatus setGuessedWord(boolean guessedWord) {
         this.guessedWord = guessedWord;
         return this;
      }
   }
}
