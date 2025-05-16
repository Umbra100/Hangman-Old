import * as styles from '../../styling/Alerts.module.css'
import { AlertContext } from './AlertInterface';
import { useContext, useState, useRef } from 'react';

/**
 * Creates an individual alert box with its styling and properties
 * @param {Object} props 
 * @param {String} props.header The main header of the box. The left side text
 * @param {String} props.body The main message of the alert
 * @param {'blue' | 'red' | 'green' | 'white'} props.color The color scheme of the alert box
 * @returns {JSX.Component}
 */
const AlertBox = ({ header, body, color, uuid }) => {
   const overflowRef = useRef(null);
   const alertUUID = useRef(uuid);
   const [alertBoxExpandClass, setAlertBoxExpandClass] = useState(styles.alertRetracted);
   const [messageExpandClass, setMessageExpandClass] = useState(styles.messageRetracted);
   const [expandSVGContent, setExpandSVGContent] = useState(<></>);
   const [expandSVGClass, setExpandSVGClass] = useState(styles.svgRetracted);
   const [expandSVGVisibility, setExpandSVGVisibility] = useState(styles.expandSVGHidden);

   //If the error message needs multiple lines, add the expand button
   const overflowCheck = () => {
      if (overflowRef.current.clientWidth >= (window.innerWidth * 0.1536)){
         setExpandSVGContent(<path d = 'M 10 30 L 90 30 L 50 70 Z'/>);
         setExpandSVGVisibility(styles.expandSVGShown);
      }
   }

   //Event that fires when the expand button is clicked
   const expandClickEvent = () => {
      if (expandSVGVisibility == styles.expandSVGShown){
         if (expandSVGClass == styles.svgRetracted){
            setExpandSVGClass(styles.svgExpanded);
            setAlertBoxExpandClass(styles.alertExpanded);
            setMessageExpandClass(styles.messageExpanded);
         }
         else {
            setExpandSVGClass(styles.svgRetracted);
            setAlertBoxExpandClass(styles.alertRetracted);
            setMessageExpandClass(styles.messageRetracted)
         }
      }
   }

   //Chooses the class for the container based on the color
   var colorClass = '';
   switch (color){
      case 'blue':
         colorClass = 'blueAlert';
         break;
      case 'red':
         colorClass = 'redAlert';
         break;
      case 'green':
         colorClass = 'greenAlert';
         break;
      case 'white':
         colorClass = 'whiteAlert';
         break;
   }

   const alertHandler = useContext(AlertContext);

   var bodyHTML = [];
   for (let textSegment of body.split('\n')){
      bodyHTML.push(textSegment, <br/>);
   }
   bodyHTML.pop();
   return (
      <div className = {styles.alertBox + ' ' + styles[colorClass] + ' ' + alertBoxExpandClass} 
         onAnimationEnd = {() => {
            alertHandler.removeAlert(alertUUID.current);
         }}
         onAnimationStart = {overflowCheck}
      >
         <svg viewBox= '0 0 100 100' className = {styles.alertIcon}>
            <path d = 'M 50 0 L 100 50 L 50 100 L 0 50 Z'/>
         </svg>
         <div>{header}</div>
         <p ref = {overflowRef} className = {messageExpandClass}>{...bodyHTML}</p>
         <svg viewBox = '0 0 100 100' onClick = {expandClickEvent} className = {styles.expandSVG + ' ' + expandSVGClass + ' ' + expandSVGVisibility}>{expandSVGContent}</svg>
      </div>
   )
}

export default AlertBox;

