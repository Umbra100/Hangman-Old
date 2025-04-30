package finalproject.controller;

import java.util.ArrayList;
import java.util.UUID;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import finalproject.model.packets.MatchListingsRequest;
import finalproject.model.packets.MatchListingsUpdate;
import finalproject.model.packets.MatchListingsUpdate.MatchListing;
import finalproject.model.packets.baseClasses.MatchInfo;
import finalproject.model.packets.baseClasses.MatchSettings;
import finalproject.model.packets.baseClasses.User;

import finalproject.model.packets.JoinMatchAction;
import finalproject.model.packets.JoinMatchResponse;

public class Controller {
   private WebController webapp;
   private ObjectMapper objectMapper = new ObjectMapper();

   public Controller(){
      this.webapp = new WebController();
   }

   public void start(){
      String[] hints = {"Hint one", "Hint two", "Hint three"};
      ArrayList<MatchListing> listings = new ArrayList<>();
      JoinMatchResponse test = new JoinMatchResponse()
         .setMatchID(UUID.randomUUID())
         .setMatchInfo(new MatchInfo()
            .setHints(hints)
            .setPlayerOne(new User("Umbra", UUID.randomUUID()))
            .setStatus("waiting")
            .setWord("banana"));

      try {
         String testString = objectMapper.writeValueAsString(test);
         System.out.println(testString);
      } catch (JsonProcessingException error){
         System.err.println(error);
      }
   }
}
