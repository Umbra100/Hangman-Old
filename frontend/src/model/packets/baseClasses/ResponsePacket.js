class ResponsePacket {
   /**@type {String} The type of the packet*/
   type = "response";
   /**@type {String} The subject of the packet*/
   subject
   /**@type {WSResponse} The websocket notation object of the packet*/
   wsResponse

   constructor(subject, sender){
      if (this.constructor == ResponsePacket) {
         throw new Error("Abstract classes can't be instantiated.");
      }
      this.subject = subject;
      this.sender = sender;
   }

   /**
    * Sets the subject of the packet
    * @param {String} subject The subject of the packet
    * @returns {RequestPacket} Returns itself to build the object
    */
   setSubject(subject){
      this.subject = subject;
      return this;
   }

   /**
    * Sets the websocket notation object of the packet
    * @param {WSResponse} wsResponse The websocket notation object of the packet
    * @returns {ResponsePacket} Returns itself to build the object
    */
   setWSResponse(wsResponse){
      this.wsResponse = wsResponse;
      return this;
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
