import RequestPacket from './baseClasses/RequestPacket';
import User from '../gameRelated/User';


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

export class RematchRequest extends RematchRequest {
   /**@type {Boolean} Whether the user wants a rematch or not*/
   wantsRematch

   constructor(sender){
      super('rematch', sender);
   }

   /**
    * Sets teh wantsRematch property of the request
    * @param {Boolean} wantsRematch Whether the user wants the rematch
    * @returns {RematchRequest} The object builder
    */
   setWantsRematch = (wantsRematch) => {
      this.wantsRematch = wantsRematch;
      return this;
   }
}
