import { sendPOSTRequest } from "./Utilites";
import AppConfig from "./AppConfig";

class ServerController {
   #url
   constructor(url){
      this.#url = url;
   }

   sendPacket = async (packet) => {
      //todo - Account for websocket await response
      if (AppConfig.IS_DEVELOPER_MODE_ENABLED){
         
      } else {
         return await sendPOSTRequest(this.#url, packet);
      }
   }
}

export default ServerController;
