package finalproject.model.gameRelated;

public class MatchBreakdown {
   private String matchType;
   private MatchInfo matchInfo;
   private MatchSettings matchSettings;

   public MatchBreakdown(){
      this.matchType = "";
      this.matchInfo = null;
      this.matchSettings = null;
   }

   public String getMatchType() {
      return matchType;
   }
   public MatchBreakdown setMatchType(String matchType) {
      this.matchType = matchType;
      return this;
   }

   public MatchInfo getMatchInfo() {
      return matchInfo;
   }
   public MatchBreakdown setMatchInfo(MatchInfo matchInfo) {
      this.matchInfo = matchInfo;
      return this;
   }

   public MatchSettings getMatchSettings() {
      return matchSettings;
   }
   public MatchBreakdown setMatchSettings(MatchSettings matchSettings) {
      this.matchSettings = matchSettings;
      return this;
   }
}
