package finalproject.model.packets.baseClasses;

public abstract class RequestPacket {
   private String type = "response";
   private String subject;
   private Sender sender;

   public RequestPacket(String subject){
      this.subject = subject;
      this.sender = null;
   }
   public RequestPacket(String subject, Sender sender){
      this.subject = subject;
      this.sender = sender;
   }
   
   public String getType() {
      return type;
   }

   public String getSubject() {
      return subject;
   }
   public void setSubject(String subject) {
      this.subject = subject;
   }

   protected Sender getBaseSender() {
      return sender;
   }
   protected void setBaseSender(Sender sender) {
      this.sender = sender;
   }
}
