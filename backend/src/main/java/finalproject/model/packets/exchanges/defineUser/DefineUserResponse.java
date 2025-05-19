package finalproject.model.packets.exchanges.defineUser;

import finalproject.model.gameRelated.User;
import finalproject.model.packets.baseClasses.ResponsePacket;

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
