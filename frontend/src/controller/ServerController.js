import { sendPOSTRequest } from "./Utilites";

class ServerController {
   #url
   constructor(url){
      this.#url = url;
   }

   sendPacket = async (packet) => {
      //todo - Account for websocket await response
      return await sendPOSTRequest(this.#url, packet);
   }
}

export default ServerController;
