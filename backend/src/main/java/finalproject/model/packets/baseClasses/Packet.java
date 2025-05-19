package finalproject.model.packets.baseClasses;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;;

@JsonIgnoreProperties(ignoreUnknown = true)
public class Packet {
   private String type;
   private String subject;

   public Packet(){
      this.type = "";
      this.subject = "";
   }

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
   public void setType(String type) {
      this.type = type;
   }

   public String getSubject() {
      return subject;
   }
   public void setSubject(String subject) {
      this.subject = subject;
   }
}
