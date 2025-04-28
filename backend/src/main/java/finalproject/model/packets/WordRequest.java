package finalproject.model.packets;

import com.fasterxml.jackson.annotation.JsonIgnore;

import finalproject.model.packets.baseClasses.RequestPacket;
import finalproject.model.packets.baseClasses.User;

public class WordRequest extends RequestPacket {
   private String difficulty;
   public WordRequest(User sender){
      super("receive-word", sender);
      this.difficulty = "";
   }

   public String getDifficulty() {
      return difficulty;
   }
   public WordRequest setDifficulty(String difficulty) {
      this.difficulty = difficulty;
      return this;
   }

   @JsonIgnore
   public User getSender(){
      return super.getBaseSender();
   }
   @JsonIgnore
   public WordRequest setSender(User sender){
      super.setBaseSender(sender);
      return this;
   }
}
