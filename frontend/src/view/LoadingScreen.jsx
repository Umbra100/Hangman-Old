import * as styles from '../styling/screens/LoadingScreen.module.css'
import ColorScheme from '../model/ColorScheme';
import { useState, useEffect } from 'react';

import LoadingWheel from './loadingScreen/LoadingWheel';

var repetitionBreaker = false;

/**
 * A loading screen meant for external or asynchronous functionality
 * @param {Object} props 
 * @param {String} props.children The text to show as the loading screen header/prompt. The program will add '...' at the end of it.
 * @param {Promise} props.task The task to execute during the loading screen. This will dictate when the loading is complete.
 * @param {Function} props.onCompletion The event function to execute when the task is complete. This is where a transition of screen change would be put.
 * @returns {JSX.Component}
 */
const LoadingScreen = ({children: text, task, onCompletion}) => {
   //Creates state trackers for the letters of the heading word
   const [letterElements, setLetterElements] = useState(
      (() => {
         var letters = [];
         for (let index = 0; index < text.length; index++){
            letters.push(
               <span className = {styles.titleLetter + ' ' + (
                  text[index] == ' '
                     ? styles.spaceChar
                     : ''
               )} key = {index}>
                  {text[index]}
               </span>
            )
         }
         return letters;
      })()
   );
   var [letterElementsTracker, setLetterElementsTracker] = useState(text.split(''));

   //Runs the background task that the loading screen is for.
   useEffect(() => {
      if (!repetitionBreaker){
         repetitionBreaker = true;
         const loadingTask = async () => {
            await task;
            onCompletion();
            repetitionBreaker = false;
         };
         loadingTask();
      }
   }, []);

   //Repeatedly updates the header to add the '...' animation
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
         <svg viewBox = '0 0 300 300' id = {styles.backgroundGraphic}>
            <path d = 'M 0 0 L 0 200 L 75 0 Z' fill = {ColorScheme.triangles.dark}/>
            <path d = 'M 0 0 L 0 125 L 50 0 Z' fill = {ColorScheme.triangles.white}/>
         </svg>
         <div id = {styles.titleText}>{...letterElements}</div><br/>
         <LoadingWheel/>
      </>
   )
}

export default LoadingScreen;

