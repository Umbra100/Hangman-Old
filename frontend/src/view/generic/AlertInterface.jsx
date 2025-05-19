import * as styles from '../../styling/Alerts.module.css';
import { memo, createContext, useState } from "react";
import AlertBox from "./AlertBox";

//A handler class object that creates alerts based on the different functions
class AlertHandler {
   #createAlertFunction
   #removeAlertFunction
   constructor(createAlertFunction, removeAlertFunction){
      this.#createAlertFunction = createAlertFunction;
      this.#removeAlertFunction = removeAlertFunction;
   }

   setCreateAlertFunction = (createAlertFunction) => {
      this.#createAlertFunction = createAlertFunction;
   }
   setRemoveAlertFunction = (removeAlertFunction) => {
      this.#removeAlertFunction = removeAlertFunction;
   }
   removeAlert = (id) => this.#removeAlertFunction(id)

   /**
    * Creates a new alert for the user
    * @param {String} header The attention grabbing text at the beginning of the alert
    * @param {String} body The main message of the alert
    * @param {'blue' | 'red' | 'green' | 'white'} color The color scheme of the alert
    * @returns {Void}
    */
   alert = (header, body, color) => this.#createAlertFunction(header, body, color)
   info = (body) => this.alert('Info!', body, 'blue');
   affirm = (body) => this.alert('Affirm!', body, 'green')
   notice = (body) => this.alert('Notice!', body, 'white')
   error = (body) => {
      if (body instanceof Error) this.alert('Error!', body.stack, 'red');
      else this.alert('Error!', body, 'red')
   }
}

const alertHandler = new AlertHandler(() => {});

//The main interface that contains all the alerts
const AlertInterface = memo(() => {
   var [alerts, setAlerts] = useState([]);
   var [alertIds, setAlertIds] = useState([]);

   //Handlers for creating the alert html and list management
   const createAlert = (header, body, color) => {
      var id = crypto.randomUUID();
      setAlerts([
         ...alerts,
         <AlertBox header = {header} body = {body} color = {color} key = {id} uuid = {id}/>
      ]);

      setAlertIds([
         ...alertIds,
         id
      ]);
   }
   const removeAlert = (id) => {
      var index = alertIds.indexOf(id);

      var alertsCopy = Array.from(alerts);
      var alertIdsCopy = Array.from(alertIds);

      alertsCopy.splice(index, 1);
      alertIdsCopy.splice(index, 1);

      setAlerts(alertsCopy);
      setAlertIds(alertIdsCopy);
   }

   alertHandler.setCreateAlertFunction(createAlert);
   alertHandler.setRemoveAlertFunction(removeAlert);

   return (
      <section id = {styles.alertContainer}>
         {...alerts}
      </section>
   )
});

export default AlertInterface;
export const AlertContext = createContext(alertHandler);

