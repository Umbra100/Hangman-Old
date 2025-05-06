import ActionPacket from './baseClasses/ActionPacket';
import User from '../User';
import MatchSettings from '../MatchSettings';
import MatchInfo from '../MatchInfo'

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
   /**@type {String} The UUID of the match to join*/
   matchID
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
    * Sets the id of the match for the request
    * @param {String} matchID The UUID of the match to join
    * @returns {JoinMatchAction} The object instance to build the packet
    */
   setMatchID  = (matchID) => {
      this.matchID = matchID;
      return this;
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
