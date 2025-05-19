package finalproject.model.gameRelated;

import java.util.UUID;

public class User {
   private String username;
   private UUID userID;
   private UUID browserID;

   public User(){
      this.username = "";
      this.userID = null;
      this.browserID = null;
   }

   public User(String username, UUID userID, UUID browserID){
      this.username = username;
      this.userID = userID;
      this.browserID = browserID;
   }
   public User(String username, String userID){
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

   public UUID getBrowserID() {
      return browserID;
   }
   public void setBrowserID(UUID browserID) {
      this.browserID = browserID;
   }

   @Override
   public String toString() {
      return "{ username: " + this.username + ", userID: " + this.userID + ", browserId: " + this.browserID + " }";
   }
}
