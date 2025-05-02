import RequestPacket from './baseClasses/RequestPacket';
import User from '../User';


/**A request packet used to request the current match listings on the server */
export class MatchListingsRequest extends RequestPacket {
   /**
    * Creates a request packet used to request the current match listings on the server
    * @param {User} sender The sender of the packet
    */
   constructor(sender){
      super('match-listings', sender);
   }
}



/**A request packet the asks the server for a hangman word based on difficulty */
export class WordRequest extends RequestPacket {
   difficulty

   /**
    * Creates a request packet the asks the server for a hangman word based on difficulty
    * @param {User} sender The sender of the packet
    */
   constructor(sender){
      super('receive-word', sender);
   }

   /**
    * Sets the difficulty of the word to request
    * @param {String} difficulty The difficulty of the word to request
    * @returns {MatchListingsRequest} The object instance to build the packet
    */
   setDifficulty = (difficulty) => {
      this.difficulty = difficulty;
      return this;
   }

}
