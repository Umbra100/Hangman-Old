class MatchSettings {
   constructor(){
      /**@type {Integer} The maximum players allowed for the match*/
      this.maxPlayers = 0;
      /**@type {String} The difficulty setting of the match*/
      this.difficulty = "";
      /**@type {Integer} The number of allowed chances for the match*/
      this.numberOfChances = 0;
      /**@type {Integer} The number of allowed hints for the match*/
      this.numberOfHints = 0;
   }

   /**
    * Sets the max players for the settings
    * @param {Integer} maxPlayers The maximum players allowed for the match
    * @returns {MatchSettings} Returns itself to build the object
    */
   setMaxPlayers(maxPlayers){
      this.maxPlayers = maxPlayers;
      return this;
   }

   /**
    * Sets the difficulty for the settings
    * @param {String} difficulty The difficulty setting for the match
    * @returns {MatchSettings} Returns itself to build the object
    */
   setDifficulty(difficulty){
      this.difficulty = difficulty;
      return this;
   }

   /**
    * Sets the number of chances for the settings
    * @param {Integer} numberOfChances The number of chances allowed for the match
    * @returns {MatchSettings} Returns itself to build the object
    */
   setNumberOfChances(numberOfChances){
      this.numberOfChances = numberOfChances;
      return this;
   }

   /**
    * Sets the number of hints for the settings
    * @param {Integer} numberOfHints The number of hints allowed for the match
    * @returns {MatchSettings} Returns itself to build the object
    */
   setNumberOfHints(numberOfHints){
      this.numberOfHints = numberOfHints;
      return this;
   }
}

export default MatchSettings;
