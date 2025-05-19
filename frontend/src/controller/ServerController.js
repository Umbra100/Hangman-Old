import { sendPOSTRequest } from "./Utilites";
import AppConfig from "./AppConfig";
import Packet from "../model/packets/baseClasses/packet";
import ResponsePacket from "../model/packets/baseClasses/ResponsePacket";

class ServerController {
   #url
   /**
    * The main server object that handles communication with the backend server through HTTP requests
    * @param {String} url The url to interact with throughout the app
    */
   constructor(url){
      this.#url = url;
   }

   /**
    * Sends a packet to the server and retrieves a response based on exchange paradigm.
    * If app is configured in developer mode, the app will return sample packets from local directory
    * @param {Packet} packet The packet to send
    * @returns {ResponsePacket} The response packet from the server
    * @async
    */
   sendPacket = async (packet) => {
      //todo - Account for websocket await response
      if (AppConfig.IS_DEVELOPER_MODE_ENABLED){
         
      } else {
         return await sendPOSTRequest(this.#url, packet);
      }
   }
}

export default ServerController;
