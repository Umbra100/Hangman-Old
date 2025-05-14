import * as styles from '../styling/screens/SingleplayerScreen.module.css'
import { useState } from 'react';
import MatchBreakdown from '../model/MatchBreakdown'

import Hangman, { HangmanStand } from "./generic/Hangman";
import WordDisplay from './gameplayScreens/WordDisplay';
import GuessedLetters from './gameplayScreens/GuessedLetters';

//todo:
//    - 

/**
 * The gameplay screen for singleplayer matches
 * @param {Object} props 
 * @param {MatchBreakdown} props.matchBreakdown The information breakdown of the match to create.
 * Only accepts breakdowns that have the type 'singleplayer'
 * @returns {JSX.Component}
 */
const SingleplayerScreen = ({ matchBreakdown, beforeStartAction }) => {
   if (matchBreakdown.type !== 'singleplayer') throw new EvalError('Invalid type value, \'singleplayer\' expected.');
   
   const [hangmanClass, setHangmanClass] = useState(styles.showing);

   return (
      <>
         <svg viewBox = '-23 -43 125 125' id = {styles.hangman} className = {hangmanClass}>
            <Hangman stageShown = {9} key = {0} animation = 'bob'/>
            <HangmanStand key = {1} transform = 'translate(0, -35)'/>
         </svg>
         <GuessedLetters id = {styles.guessedLetters} letters = {'observati'}/>
         <WordDisplay id = {styles.wordDisplay}>Test Here</WordDisplay>
      </>
   )
}

export default SingleplayerScreen;
