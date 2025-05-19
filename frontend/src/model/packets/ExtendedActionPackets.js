import ActionPacket from './baseClasses/ActionPacket';
import User from '../gameRelated/User';
import MatchSettings from '../gameRelated/MatchSettings';
import MatchInfo from '../gameRelated/MatchInfo'

/**An action packet that will tell the server to give the client a userID for the sender object */
export class DefineUserAction extends ActionPacket {
   /**@type {String} The username the user inputs*/
   username
   /**@type {String} The browser UUID associated with the browser instance*/
   browserID

   /**Creates an action packet that will tell the server to give the client a userID for the sender object */
   constructor(){
      super('define-user', null);
   }

   /**
    * Sets the username that the server will associate the UUID to
    * @param {String} username The username the user inputs
    * @returns {DefineUserAction} The object instance to build the packet
    */
   setUsername = (username) => {
      this.username = username;
      return this;
   }

   /**
    * Sets the browser UUID that the server will associate the user info to that browser
    * @param {String} browserID The UUID associated with the user's browser
    * @returns {DefineUserAction} The object instance to build the packet
    */
   setBrowserID = (browserID) => {
      this.browserID = browserID;
      return this;
   }
}



/**An action packet that will tell the server to let the client host a match */
export class HostMatchAction extends ActionPacket {
   /**@type {MatchSettings} The settings of the match to host*/
   matchSettings

   /**
    * Creates an action packet that will tell the server to let the client host a match
    * @param {User} sender The sender of the action packet
    */
   constructor(sender){
      super('host-match', sender);
   }

   /**
    * Sets the settings of the match you're going to host
    * @param {MatchSettings} matchSettings The settings of the match to host
    * @returns {HostMatchAction} The object instance to build the packet
    */
   setMatchSettings = (matchSettings) => {
      this.matchSettings = matchSettings;
      return this;
   }
}



/**An action packet that will tell the server to let the client join a match */
export class JoinMatchAction extends ActionPacket {
   /**@type {MatchInfo} The info of the match to join */
   matchInfo

   /**
    * Creates an action packet that will tell the server to let the client join a match
    * @param {User} sender The sender of the action packet
    */
   constructor(sender){
      super('join-match', sender);
   }

   /**
    * Sets the match info for the request
    * @param {MatchInfo} matchInfo The info of the match to join
    * @returns {JoinMatchAction} The object instance to build the packet
    */
   setMatchInfo = (matchInfo) => {
      this.matchInfo = matchInfo;
      return this;
   }
}

export class ReadyConfirmAction extends ActionPacket {
   constructor(sender){
      super('ready-confirm', sender);
   }
}



/**An packet that sends an acknowledgement notice to the server that a match has ended */
export class EndAcknowledgementAction extends ActionPacket {
   /**
    * Creates a packet that sends an acknowledgement notice to the server that a match has ended
    * @param {User} sender The sender of the packet
    */
   constructor(sender){
      super('end-acknowledgement', sender);
   }
}

export class EndStreamAction extends ActionPacket {
   /**@type {'matchListings' | 'matchUpdates' | 'all'} The data stream to cancel*/
   targetStream

   /**
    * Creates a packet meant for cancelling a data stream from the server websocket
    * @param {User} sender The sender of the packet
    */
   constructor(sender){
      super('end-stream', sender)
   }

   /**
    * Sets the target data stream of the packet
    * @param {'matchListings' | 'matchUpdates' | 'all'} targetStream The data stream to cancel*
    * @returns 
    */
   setTargetStream = (targetStream) => {
      this.targetStream = targetStream;
      return this;
   }
}


export class DeleteUserAction extends ActionPacket {
   /**
    * Creates a packet meant for deleting the user data when they exit the game
    * @param {User} sender The sender of the packet
    */
   constructor(sender){
      super('delete-user', sender);
   }
}
