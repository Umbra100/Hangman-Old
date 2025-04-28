package finalproject.model.packets.baseClasses;

public abstract class RequestPacket {
   private String type = "response";
   private String subject;
   private User sender;

   public RequestPacket(String subject){
      this.subject = subject;
      this.sender = null;
   }
   public RequestPacket(String subject, User sender){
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

   protected User getBaseSender() {
      return sender;
   }
   protected void setBaseSender(User sender) {
      this.sender = sender;
   }
}
