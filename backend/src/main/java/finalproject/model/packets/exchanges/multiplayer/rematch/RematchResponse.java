package finalproject.model.packets.exchanges.multiplayer.rematch;

import finalproject.model.packets.baseClasses.ResponsePacket;

public class RematchResponse extends ResponsePacket {
   private String status;

   public RematchResponse(){
      super("rematch");
      this.status = "";
   }

   public String getStatus() {
      return status;
   }
   public RematchResponse setStatus(String status) {
      this.status = status;
      return this;
   }
   
   public WSResponse getWSResponse(){
      return super.getBaseWsResponse();
   }
   public RematchResponse setWSResponse(WSResponse wsResponse){
      super.setBaseWSResponse(wsResponse);
      return this;
   }
}
