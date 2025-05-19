import ResponsePacket from './baseClasses/ResponsePacket';
import MatchInfo from '../gameRelated/MatchInfo';
import MatchSettings from '../gameRelated/MatchSettings'
import User from '../gameRelated/User';
import PlayerStatus from '../gameRelated/PlayerStatus';

/**A wrapper class that contains the response from the server for the hangman word */
export class WordResponse extends ResponsePacket {
   /**@type {String} The word that was given by the server*/
   word
   /**@type {String[]} The hints associated with the word*/
   hints

   /**Creates an empty word response. Requires the buildFromJSON method to get data from the JSON response string */
   constructor(){
      super();
      this.word = "";
      this.hints = [];
   }
}


/**A wrapper class that contains the response from the server for the result to joining a match*/
export class JoinMatchResponse extends ResponsePacket {
   /**@type {String} The UUID for the match */
   matchID
   /**@type {MatchInfo} */
   matchInfo

   /**Creates an empty join match response. Requires the buildFromJSON method to get data from the JSON response string */
   constructor(){
      super();
      this.matchID = "";
      this.matchInfo = null;
   }
}

export class ReadyConfirmResponse extends ResponsePacket {
   constructor(){
      super('ready-confirm');
   }
}


/**A wrapper class that contains the response from the server for the result to hosting a match*/
export class HostMatchResponse extends ResponsePacket {
   /**@type {'waiting' | 'ongoing' | 'finished'} The status of the match you host*/
   status
   /**@type {MatchInfo} The info of the match that was created for you to host*/
   matchInfo

   /**Creates an empty host match response. Requires the buildFromJSON method to get data from the JSON response string */
   constructor(){
      super();
      this.status = "";
      this.matchInfo = null;
   }
}


/**A wrapper class that contains the response from the server for the result of defining the client's user object*/
export class DefineUserResponse extends ResponsePacket {
   /**@type {User} The user information containing the username and ID*/
   userInfo

   /**Creates an empty define user response. Requires the buildFromJSON method to get data from the JSON response string */
   constructor(){
      super();
      this.userInfo = null;
   }
}

/**A wrapper class that contains the match listings that are active on the server */
export class MatchListingsUpdateResponse extends ResponsePacket {
   /**@type {Array<MatchListing>} The list of match listings active*/
   listings

   /**Creates an empty listing update response. Requires the buildFromJSON method to get data from the JSON response string */
   constructor(){
      super();
      this.listings = [];
   }
}

/**A wrapper class for each individual match listing */
export class MatchListing {
   /**@type {String} The UUID of the match*/
   matchID
   /**@type {MatchInfo} The information of the match*/
   matchInfo
   /**@type {MatchSettings} The settings of the match*/
   matchSettings

   /**Creates an empty define match listing. Requires the buildFromJSON method to get data from the JSON response string */
   constructor(){
      this.matchID = "";
      this.matchInfo = null;
      this.matchSettings = null;
   }
}

/**A wrapper class that contains updated information of the ongoing match */
export class MatchUpdateResponse extends ResponsePacket {
   /**@type {MatchInfo} The info for the match*/
   matchInfo
   /**@type {PlayerStatus} The status of player one*/
   playerOneStatus
   /**@type {PlayerStatus} The status of player two*/
   playerTwoStatus

   /**Creates an empty match update response. Requires the buildFromJSON method to get data from the JSON response string */
   constructor(){
      super();
      this.matchInfo = null;
      this.playerOneStatus = null;
      this.playerTwoStatus = null;
   }
}

export class RematchResponse extends ResponsePacket {
   /**@type {'requested' | 'rejected' | 'accepted'} The status of the rematch exchange*/
   status

   /**Creates a rematch response with default properties */
   constructor(){
      super('rematch');
      this.status = 'requested'; 
   }

   /**
    * Sets the status of the rematch exchange
    * @param {'requested' | 'rejected' | 'accepted'} status The status of the rematch exchange
    * @returns 
    */
   setStatus = (status) => {
      this.status = status;
      return this;
   }
}
