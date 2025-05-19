import Packet from "./packet";
class ResponsePacket extends Packet {
   /**@type {WSResponse} The websocket notation object of the packet*/
   wsResponse

   /**
    * Sets the base data for a response packet from the server
    * @param {String} subject The subject of the response
    */
   constructor(subject){
      super('response', subject);
      if (this.constructor == ResponsePacket) {
         throw new Error("Abstract classes can't be instantiated.");
      }
   }
}

export class WSResponse {
   /**
    * An object denoting whether the client should wait for an incoming response form the websocket
    * @param {Boolean} waitForResponse Whether or not the client should wait for an incoming response
    * @param {String} responseSubject What subject to look out for if a response is expected
    */
   constructor(waitForResponse, responseSubject){
      /**@type {Boolean} Whether or not the client should wait for an incoming response*/
      this.waitForResponse = waitForResponse;
      /**@type {String} What subject to look out for if a response is expected*/
      this.responseSubject = responseSubject;
   }
}

export default ResponsePacket
