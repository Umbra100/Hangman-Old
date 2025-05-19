import Packet from "./packet";

class RequestPacket extends Packet{
   /**@type {User} The sender of the packet*/
   sender;

   /**
    * Creates the base data for a request packet
    * @param {String} subject The subject of the request packet
    * @param {User} sender The sender in which the packet was sent from
    */
   constructor(subject, sender){
      super('request', subject)
      if (this.constructor == RequestPacket) {
         throw new Error("Abstract classes can't be instantiated.");
      }
      this.sender = sender;
   }

   /**
    * Sets teh sender of the packet
    * @param {User} sender The sender of the packet
    * @returns {RequestPacket} Returns itself to build the object
    */
   setSender(sender){
      this.sender = sender;
      return this;
   }
}

export default RequestPacket;
