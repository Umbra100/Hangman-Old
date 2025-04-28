package finalproject.model.packets;

import finalproject.model.packets.baseClasses.ResponsePacket;
import finalproject.model.packets.baseClasses.User;

public class DefineUserResponse extends ResponsePacket {
   private User userInfo;

   public DefineUserResponse(){
      super("define-user");
   }

   public User getUserInfo() {
      return userInfo;
   }
   public DefineUserResponse setUserInfo(User userInfo) {
      this.userInfo = userInfo;
      return this;
   }
}
