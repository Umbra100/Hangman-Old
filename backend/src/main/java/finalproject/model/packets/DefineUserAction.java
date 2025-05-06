package finalproject.model.packets;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import finalproject.model.packets.baseClasses.ActionPacket;

@JsonIgnoreProperties(ignoreUnknown = true)
public class DefineUserAction extends ActionPacket {
   private String username;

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
}
