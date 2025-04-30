package finalproject.controller;

import java.util.UUID;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import finalproject.model.packets.DefineUserAction;
import finalproject.model.packets.WordRequest;
import finalproject.model.packets.WordResponse;
import finalproject.model.packets.baseClasses.MatchInfo;
import finalproject.model.packets.baseClasses.MatchSettings;
import finalproject.model.packets.baseClasses.User;
import finalproject.model.packets.HostMatchAction;
import finalproject.model.packets.HostMatchResponse;

public class Controller {
   private WebController webapp;
   private ObjectMapper objectMapper = new ObjectMapper();

   public Controller(){
      this.webapp = new WebController();
   }

   public void start(){
      String[] hints = {"Hint one", "Hint two", "Hint three"};
      HostMatchResponse test = new HostMatchResponse()
         .setMatchInfo(new MatchInfo()
            .setWord("Banana")
            .setStatus("ongoing")
            .setPlayerOne(new User("Umbra", UUID.randomUUID()))
            .setPlayerTwo(new User("Umbra", UUID.randomUUID()))
            .setHints(hints));

      try {
         String testString = objectMapper.writeValueAsString(test);
         System.out.println(testString);
      } catch (JsonProcessingException error){
         System.err.println(error);
      }
   }
}
