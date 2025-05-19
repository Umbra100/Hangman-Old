package finalproject.model.packets.exchanges.singleplayer.word;

import finalproject.model.packets.baseClasses.ResponsePacket;

public class WordResponse extends ResponsePacket {
   private String word;

   public WordResponse(){
      super("receive-word");
      this.word = "";
   }

   public String getWord(){
      return this.word;
   }
   public WordResponse setWord(String word){
      this.word = word;
      return this;
   }
}
