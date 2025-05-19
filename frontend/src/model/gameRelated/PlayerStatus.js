/**A wrapper class containing a players status and activity */
class PlayerStatus {
   /**@type {User} The user this information is tied to*/
   player
   /**@type {String[]} The letters that were guessed by this user*/
   lettersGuessed
   /**@type {Integer} The amount of hints used by the user*/
   hintsUsed
   /**@type {Boolean} Whether the user has guess the word*/
   guessedWord

   /**Creates a wrapper class containing a players status and activity */
   constructor(){
      this.player = null;
      this.lettersGuessed = [];
      this.hintsUsed = 0;
      this.guessedWord = false;
   }
}

export default PlayerStatus;
