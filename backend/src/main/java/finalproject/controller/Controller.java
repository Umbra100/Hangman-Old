package finalproject.controller;

import java.util.ArrayList;
import java.util.UUID;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import finalproject.model.packets.MatchListingsRequest;
import finalproject.model.packets.MatchListingsUpdate;
import finalproject.model.packets.MatchListingsUpdate.MatchListing;
import finalproject.model.packets.MatchUpdateResponse.PlayerStatus;
import finalproject.model.packets.baseClasses.MatchInfo;
import finalproject.model.packets.baseClasses.MatchSettings;
import finalproject.model.packets.baseClasses.User;

import finalproject.model.packets.JoinMatchAction;
import finalproject.model.packets.JoinMatchResponse;

import finalproject.model.packets.MatchUpdateResponse;

public class Controller {
   private WebController webapp;
   private ObjectMapper objectMapper = new ObjectMapper();

   public Controller(){
      this.webapp = new WebController();
   }

   public void start(){
      String[] hints = {"Hint one", "Hint two", "Hint three"};
      ArrayList<String> playerOneGuesses = new ArrayList<>();
      playerOneGuesses.add("b");
      playerOneGuesses.add("a");
      playerOneGuesses.add("k");

      ArrayList<String> playerTwoGuesses = new ArrayList<>();
      playerTwoGuesses.add("m");
      playerTwoGuesses.add("q");
      playerTwoGuesses.add("a");

      MatchUpdateResponse test = new MatchUpdateResponse()
         .setMatchID(UUID.randomUUID())
         .setMatchInfo(new MatchInfo()
            .setStatus("ongoing")
            .setWord("banana")
            .setHints(hints)
            .setPlayerOne(new User("Umbra", UUID.randomUUID()))
            .setPlayerTwo(new User("Jack", UUID.randomUUID())))
         .setPlayerOneStatus(new PlayerStatus()
            .setPlayer(new User("Umbra", UUID.randomUUID()))
            .setHintsUsed(2)
            .setGuessedWord(false)
            .setLettersGuessed(playerOneGuesses))
         .setPlayerTwoStatus(new PlayerStatus()
            .setPlayer(new User("Jack", UUID.randomUUID()))
            .setHintsUsed(1)
            .setGuessedWord(true)
            .setLettersGuessed(playerTwoGuesses));

      try {
         String testString = objectMapper.writeValueAsString(test);
         System.out.println(testString);
      } catch (JsonProcessingException error){
         System.err.println(error);
      }
   }
}
