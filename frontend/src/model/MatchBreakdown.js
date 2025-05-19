import MatchInfo from "./MatchInfo";
import MatchSettings from "./MatchSettings";

class MatchBreakdown {
   constructor(){
      /**@type {'singleplayer' | 'multiplayer'} The type of match it is for the screen to create*/
      this.type = "";
      /**@type {MatchInfo} The match info of the match*/
      this.matchInfo = null;
      /**@type {MatchSettings} The match settings of the match*/
      this.matchSettings = null;
   }

   /**
    * Sets the type of the match
    * @param {'singleplayer' | 'multiplayer'} type The type of match it is for the screen to create
    * @returns {MatchBreakdown} The builder for this object
    */
   setType = (type) => {
      this.type = type;
      return this;
   }

   /**
    * Sets the match info
    * @param {MatchInfo} matchInfo The info of the match
    * @returns {MatchBreakdown} The builder for this object
    */
   setMatchInfo = (matchInfo) => {
      this.matchInfo = matchInfo;
      return this;
   }

   /**
    * Sets the match settings
    * @param {MatchSettings} matchSettings The settings of the match
    * @returns {MatchBreakdown} The builder for this object
    */
   setMatchSettings = (matchSettings) => {
      this.matchSettings = matchSettings;
      return this;
   }
}

export default MatchBreakdown;
