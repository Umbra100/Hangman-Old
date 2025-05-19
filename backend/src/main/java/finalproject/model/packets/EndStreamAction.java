package finalproject.model.packets;

import finalproject.model.gameRelated.User;
import finalproject.model.packets.baseClasses.ActionPacket;

public class EndStreamAction extends ActionPacket {
   private String targetStream;

   public EndStreamAction(User sender){
      super("end-stream", sender);
      this.targetStream = "";
   }

   public String getTargetStream() {
      return targetStream;
   }
   public EndStreamAction setTargetStream(String targetStream) {
      this.targetStream = targetStream;
      return this;
   }
}
