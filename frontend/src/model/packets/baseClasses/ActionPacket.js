import User from "../../User";

class ActionPacket {
   /**@type {String} The type of the packet*/
   type = "action";
   /**@type {String} The subject of the packet*/
   subject
   /**@type {User} The sender of the packet*/
   sender

   constructor() {
      if (this.constructor == ActionPacket) {
         throw new Error("Abstract classes can't be instantiated.");
      }
   }
   constructor(subject, sender){
      if (this.constructor == ActionPacket) {
         throw new Error("Abstract classes can't be instantiated.");
      }
      this.subject = subject;
      this.sender = sender;
   }

   /**
    * Sets the subject of the packet
    * @param {String} subject The subject of the packet
    * @returns {ActionPacket} Returns itself to build the object
    */
   setSubject(subject){
      this.subject = subject;
      return this;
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
