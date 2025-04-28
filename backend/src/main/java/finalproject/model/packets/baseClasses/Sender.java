package finalproject.model.packets.baseClasses;

import java.util.UUID;

public class Sender {
   private String username;
   private UUID userID;

   public Sender(String username, UUID userID){
      this.username = username;
      this.userID = userID;
   }
   public Sender(String username, String userID){
      this.username = username;
      this.userID = UUID.fromString(userID);
   }
   
   public String getUsername() {
      return username;
   }
   public void setUsername(String username) {
      this.username = username;
   }

   public UUID getUserID() {
      return userID;
   }
   public void setUserID(UUID userID) {
      this.userID = userID;
   }
}
