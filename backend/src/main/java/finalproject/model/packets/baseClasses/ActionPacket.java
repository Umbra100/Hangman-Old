package finalproject.model.packets.baseClasses;

import finalproject.model.User;

public abstract class ActionPacket {
   private String type = "action";
   private String subject;
   private User sender;

   public ActionPacket(String subject, User sender){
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

   protected User getBaseSender() {
      return sender;
   }
   protected void setBaseSender(User sender) {
      this.sender = sender;
   }
}
