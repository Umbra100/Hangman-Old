package finalproject.model.gameRelated;

public class WordData{
   private String word;
   private String[] hints;

   public WordData() {
      this.word = "";
      this.hints = new String[3];
   }

   public WordData(String word, String[] hints) {
      this.word = word;
      this.hints = hints;
   }

   public String getWord() {
      return word;
   }

   public void setWord(String word) {
      this.word = word;
   }

   public String[] getHints() {
      return hints;
   }

   public void setHints(String[] hints) {
      this.hints = hints;
   }

   @Override
   public String toString() {
      String result = "";
      result += "{ \"word\":\"" + word + "\", \"hints\": [";
      for (String hint : hints){
         result += "\"" + hint + "\",";
      }
      result += "]}";

      return result;
   }
}
