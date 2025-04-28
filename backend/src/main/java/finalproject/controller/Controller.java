package finalproject.controller;

import java.util.UUID;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import finalproject.model.packets.DefineUserAction;
import finalproject.model.packets.DefineUserResponse;
import finalproject.model.packets.baseClasses.User;

public class Controller {
   private WebController webapp;
   private ObjectMapper objectMapper = new ObjectMapper();

   public Controller(){
      this.webapp = new WebController();
   }

   public void start(){
      DefineUserAction test = new DefineUserAction()
         .setUsername("Umbra");

      try {
         String testString = objectMapper.writeValueAsString(test);
         System.out.println(testString);
      } catch (JsonProcessingException error){
         System.err.println(error);
      }
   }
}
