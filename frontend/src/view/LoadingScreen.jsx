import * as styles from '../styling/screens/LoadingScreen.module.css'
import { useState, useEffect } from 'react';

import LoadingWheel from './loadingScreen/LoadingWheel';

var repetitionBreaker = false;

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
   const [letterElements, setLetterElements] = useState(
      (() => {
         var letters = [];
         for (let index = 0; index < text.length; index++){
            letters.push(
               <span className = {styles.titleLetter} key = {index}>{text[index]}</span>
            )
         }
         return letters;
      })()
   );
   var [letterElementsTracker, setLetterElementsTracker] = useState(text.split(''));

   useEffect(() => {
      if (!repetitionBreaker){
         repetitionBreaker = true;
         const loadingTask = async () => {
            await task;
            onCompletion();
         };
         loadingTask();
      }
   }, []);

   useEffect(() => {
      const updateTitle = async () => {
         await new Promise((resolve, reject) => setTimeout(resolve, 500));
         if (letterElementsTracker[ letterElementsTracker.length - 3 ] == '.'){
         
            setLetterElements(letterElements.slice(
               0,
               letterElements.length - 3
            ));
   
            setLetterElementsTracker(letterElementsTracker.slice(
               0,
               letterElementsTracker.length - 3
            ));
         } else {
            setLetterElements([
               ...letterElements,
               <span className = {styles.titleLetter} key = {letterElements.length}>.</span>
            ]);
   
            setLetterElementsTracker([
               ...letterElementsTracker,
               '.'
            ]);
         }
      }
      updateTitle();
   }, [letterElements, letterElementsTracker]);

   return (
      <>
         <div id = {styles.titleText}>{...letterElements}</div><br/>
         <LoadingWheel/>
      </>
   )
}

export default LoadingScreen;
