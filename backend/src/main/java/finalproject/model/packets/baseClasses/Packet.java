package finalproject.model.packets.baseClasses;

public abstract class Packet {
   private String type;
   private String subject;

   /**
    * Creates a base packet with a packet type and subject
    * @param type The type of the packet
    * @param subject The subject of the packet
    */
   public Packet(String type, String subject){
      this.type = type;
      this.subject = subject;
   }

   public String getType() {
      return type;
   }
   protected void setType(String type) {
      this.type = type;
   }

   public String getSubject() {
      return subject;
   }
   public void setSubject(String subject) {
      this.subject = subject;
   }
}
