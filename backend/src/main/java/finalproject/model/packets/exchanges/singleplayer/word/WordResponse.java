package finalproject.model.packets.exchanges.singleplayer.word;

import finalproject.model.packets.baseClasses.ResponsePacket;

public class WordResponse extends ResponsePacket {
   private String word;
   private String[] hints;

   public WordResponse(){
      super("receive-word");
      this.word = "";
      this.hints = null;
   }

   public String getWord(){
      return this.word;
   }
   public WordResponse setWord(String word){
      this.word = word;
      return this;
   }

   public String[] getHints() {
      return hints;
   }
   public WordResponse setHints(String[] hints) {
      this.hints = hints;
      return this;
   }
}
