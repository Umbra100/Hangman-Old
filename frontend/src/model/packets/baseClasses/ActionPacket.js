import User from "../../gameRelated/User";
import Packet from "./Packet";

class ActionPacket extends Packet {
   /**@type {User} The sender of the packet*/
   sender
   
   /**
    * Creates the base data for an action packet
    * @param {String} subject The subject of the action packet
    * @param {User} sender The sender in which the packet was sent from
    */
   constructor(subject, sender){
      super('action', subject)
      if (this.constructor == ActionPacket) {
         throw new Error("Abstract classes can't be instantiated.");
      }
      this.sender = sender;
   }

   /**
    * Sets teh sender of the packet
    * @param {User} sender The sender of the packet
    * @returns {ActionPacket} Returns itself to build the object
    */
   setSender(sender){
      this.sender = sender;
      return this;
   }
}

export default ActionPacket;
