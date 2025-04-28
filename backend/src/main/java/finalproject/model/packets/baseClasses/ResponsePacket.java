package finalproject.model.packets.baseClasses;

import com.fasterxml.jackson.annotation.JsonProperty;

public abstract class ResponsePacket {
   private String type = "response";
   private String subject;
   
   @JsonProperty("wsResponse")
   private WSResponse wsResponse;

   public ResponsePacket(String subject){
      this.subject = subject;
      this.wsResponse = new WSResponse();
   }
   public ResponsePacket(String subject, WSResponse wsResponse){
      this.subject = subject;
      this.wsResponse = wsResponse;
   }

   public String getType() {
      return type;
   }

   public String getSubject() {
      return subject;
   }
   public void setSubject(String subject) {
      this.subject = subject;
   }

   protected WSResponse getBaseWsResponse() {
      return wsResponse;
   }
   protected void setBaseWSResponse(WSResponse wsResponse) {
      this.wsResponse = wsResponse;
   }

   //A class for noting whether the client should wait for an incoming WS message
   public static class WSResponse {
      private boolean waitForResponse;
      private String responseSubject;

      /**A class for noting whether the client should wait for an incoming WS message */
      public WSResponse(){
         this.waitForResponse = false;
         this.responseSubject = null;
      }
      /**
       * A class for noting whether the client should wait for an incoming WS message
       * @param responseSubject The subject field that the client will look for
       */
      public WSResponse(String responseSubject){
         this.waitForResponse = true;
         this.responseSubject = responseSubject;
      }

      public boolean getWaitForResponse() {
         return waitForResponse;
      }
      public void setWaitForResponse(boolean waitForResponse) {
         this.waitForResponse = waitForResponse;
      }

      public String getResponseSubject() {
         return responseSubject;
      }
      public void setResponseSubject(String responseSubject) {
         this.responseSubject = responseSubject;
      }
   }
}
