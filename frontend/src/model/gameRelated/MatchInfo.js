import User from "./User";

class MatchInfo {
   constructor(){
      /**@type {String} The UUID for the match */
      this.matchID = "";
      /**@type {'waiting' | 'ongoing' | 'finished'} The status of the match. Either 'waiting', 'ongoing', or 'finished'*/
      this.status = "";
      /**@type {String} The word chosen for the match */
      this.word = "";
      /**@type {String[]} The hints that are associated with the word */
      this.hints = [];
      /**@type {User} The hosting player of the match*/
      this.playerOne = null;
      /**@type {User} The second player of the match*/
      this.playerTwo = null;
   }

   /**
    * Sets the match id of the match info
    * @param {String} matchID The UUID for the match
    * @returns {MatchInfo} The object builder
    */
   setMatchID(matchID){
      this.matchID = matchID;
      return this;
   }

   /**
    * Sets the status of the match info
    * @param {'waiting' | 'ongoing' | 'finished'} status The status of the match. Either 'waiting', 'ongoing', or 'finished'
    * @returns {MatchInfo} Itself for the builder
    */
   setStatus(status){
      this.status = status;
      return this;
   }

   /**
    * Sets the word of the match info
    * @param {String} word The word chosen for the match
    * @returns {MatchInfo} Itself for the builder
    */
   setWord(word){
      this.word = word;
      return this;
   }

   /**
    * Sets the hints of the match info
    * @param {String[]} hints The hints that are associated with the word
    * @returns {MatchInfo} Itself for the builder
    */
   setHints(hints){
      this.hints = hints;
      return this;
   }

   /**
    * Sets the first player of the match info
    * @param {User} user The hosting player of the match*
    * @returns {MatchInfo} Itself for the builder
    */
   setPlayerOne(user){
      this.playerOne = user;
      return this;
   }

   /**
    * Sets the second player of the match info
    * @param {User} user The second player of the match*
    * @returns {MatchInfo} Itself for the builder
    */
   setPlayerTwo(user){
      this.playerTwo = user;
      return this;
   }
}

export default MatchInfo;
