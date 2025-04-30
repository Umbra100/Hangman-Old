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

public class Controller {
   private WebController webapp;
   private ObjectMapper objectMapper = new ObjectMapper();

   public Controller(){
      this.webapp = new WebController();
   }

   public void start(){
      String[] hints = {"Hint one", "Hint two", "Hint three"};
      ArrayList<MatchListing> listings = new ArrayList<>();
      listings.add(new MatchListing()
         .setMatchID(UUID.randomUUID())
         .setMatchInfo(new MatchInfo()
            .setStatus("open")
            .setWord("banana")
            .setHints(hints)
            .setPlayerOne(new User("Umbra", UUID.randomUUID()))
            .setPlayerTwo(null))
         .setMatchSettings(new MatchSettings()
            .setDifficulty("H")
            .setMaxPlayers(2)
            .setNumberOfChances(6)
            .setNumberOfHints(3)));

         listings.add(new MatchListing()
            .setMatchID(UUID.randomUUID())
            .setMatchInfo(new MatchInfo()
               .setStatus("open")
               .setWord("banana")
               .setHints(hints)
               .setPlayerOne(new User("Billy", UUID.randomUUID()))
               .setPlayerTwo(new User("Bob", UUID.randomUUID())))
            .setMatchSettings(new MatchSettings()
               .setDifficulty("E")
               .setMaxPlayers(2)
               .setNumberOfChances(6)
               .setNumberOfHints(2)));
      MatchListingsUpdate test = new MatchListingsUpdate()
         .setListings(listings);

      try {
         String testString = objectMapper.writeValueAsString(test);
         System.out.println(testString);
      } catch (JsonProcessingException error){
         System.err.println(error);
      }
   }
}
