package finalproject.model.packets.exchanges.defineUser;

import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import finalproject.model.packets.baseClasses.ActionPacket;

@JsonIgnoreProperties(ignoreUnknown = true)
public class DefineUserAction extends ActionPacket {
   private String username;
   private UUID browserID;

   public DefineUserAction(){
      super("define-user", null);
      this.username = "";
   }
   
   public String getUsername() {
      return username;
   }
   public DefineUserAction setUsername(String username) {
      this.username = username;
      return this;
   }

   public UUID getBrowserID() {
      return browserID;
   }
   public DefineUserAction setBrowserID(UUID browserID) {
      this.browserID = browserID;
      return this;
   }
}
