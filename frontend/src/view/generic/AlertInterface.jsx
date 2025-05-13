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
   removeAlert = () => this.#removeAlertFunction()

   alert = (header, body, color) => this.#createAlertFunction(header, body, color)
   error = (body) => this.alert('Error!', body, 'red')
   info = (body) => this.alert('Info!', body, 'blue');
   affirm = (body) => this.alert('Affirm!', body, 'green')
   notice = (body) => this.alert('Notice!', body, 'white')
}

const alertHandler = new AlertHandler(() => {});

//The main interface that contains all the alerts
const AlertInterface = memo(() => {
   var [alerts, setAlerts] = useState([]);

   //Handlers for creating the alert html and list management
   const createAlert = (header, body, color) => setAlerts([
      ...alerts,
      <AlertBox header = {header} body = {body} color = {color} key = {crypto.randomUUID()}/>
   ]);
   const removeAlert = () => setAlerts(alerts.slice(1));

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
