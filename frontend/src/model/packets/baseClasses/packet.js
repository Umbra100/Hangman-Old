class Packet {
   /**@type {String} The type of the packet*/
   type;
   /**@type {String} The subject of the packet*/
   subject

   /**
    * Creates the base data for a given packet
    * @param {String} type The type of the packet
    * @param {String} subject The subject the packet relates to
    */
   constructor(type, subject){
      if (this.constructor == ActionPacket) {
         throw new Error("Abstract classes can't be instantiated.");
      }
      this.type = type;
      this.subject = subject;
   }

   /**
    * Sets the type of the packet
    * @param {String} type The type of the packet
    * @returns {Packet} Returns builder object
    */
   setType = (type) => {
      this.type = type;
      return this;
   }

   /**
    * Sets the subject of the packet
    * @param {String} subject The subject of the packet
    * @returns {Packet} Returns builder object
    */
   setSubject = (subject) => {
      this.subject = subject;
      return this;
   }
}

export default Packet;
