import * as styles from '../styling/screens/LoadingScreen.module.css'

import LoadingWheel from './loadingScreen/LoadingWheel';

/**
 * 
 * @param {Object} props 
 * @param {String} props.children
 * @param {Promise} props.task
 * @param {Function} props.onCompletion
 * 
 * @returns 
 */
const LoadingScreen = ({children: text, task, onCompletion}) => {
   var letterElementsHTML = [];
   for (let index = 0; index < text.length; index++){
      letterElementsHTML.push(
         <span className = {styles.titleLetter} key = {index}>{text[index]}</span>
      )
   }

   const loadingTask = async () => task.then(onCompletion);
   loadingTask();

   return (
      <>
         <div id = {styles.titleText}>{...letterElementsHTML}</div><br/>
         <LoadingWheel/>
      </>
   )
}

export default LoadingScreen;
