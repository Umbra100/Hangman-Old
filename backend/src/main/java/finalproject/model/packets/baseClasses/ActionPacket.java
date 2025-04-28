package finalproject.model.packets.baseClasses;

public abstract class ActionPacket {
   private String type = "action";
   private String subject;
   private Sender sender;

   public ActionPacket(String subject, Sender sender){
      this.subject = subject;
      this.sender = sender;
   }

   public String getType(){
      return this.type;
   }

   public String getSubject() {
      return subject;
   }
   public void setSubject(String subject) {
      this.subject = subject;
   }

   protected Sender getSender() {
      return sender;
   }
   protected void setSender(Sender sender) {
      this.sender = sender;
   }
}
