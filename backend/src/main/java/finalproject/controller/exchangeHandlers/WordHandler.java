package finalproject.controller.exchangeHandlers;

import io.javalin.http.Context;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import finalproject.controller.IOController;
import finalproject.model.gameRelated.WordData;
import finalproject.model.packets.exchanges.singleplayer.word.WordRequest;
import finalproject.model.packets.exchanges.singleplayer.word.WordResponse;

public class WordHandler {
   private ObjectMapper mapper;

   public WordHandler(){
      this.mapper = new ObjectMapper();
   }

   public WordData getRandomWord(String difficulty){
      WordData word = new WordData();
      String targetDataPath = "";
      switch (difficulty){
         case "easy":
            targetDataPath = "easyWords.json";
            break;
         case "medium":
            break;
         case "hard":
            break;
      }

      try {
         String dataString = IOController.readFileFromClasspath(targetDataPath);
         WordData[] dataObject = mapper.readValue(dataString, WordData[].class);

         int randomIndex = (int) (Math.random() * dataObject.length);
         word = dataObject[randomIndex];
      } catch (JsonProcessingException error){
         System.err.println(error.getMessage());
         return null;
      }

      return word;
   }

   public void handleRequestPacket(Context ctx){
      WordRequest packet = ctx.bodyAsClass(WordRequest.class);
      WordData randomWord = getRandomWord(packet.getDifficulty());

      WordResponse response = new WordResponse()
         .setWord(randomWord.getWord())
         .setHints(randomWord.getHints());

      ctx.json(response);
   }
}
