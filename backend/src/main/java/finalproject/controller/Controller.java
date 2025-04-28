package finalproject.controller;

import com.fasterxml.jackson.databind.ObjectMapper;

public class Controller {
   private WebController webapp;
   private ObjectMapper objectMapper = new ObjectMapper();

   public Controller(){
      this.webapp = new WebController();
   }

   public void start(){
      // Test test = new Test()
      //    .setWSResponse(new WSResponse("New Subject!"));
      // try {
      //    String testString = objectMapper.writeValueAsString(test);
      //    System.out.println(testString);
      // } catch (JsonProcessingException error){
      //    System.err.println(error);
      // }
   }
}
