import * as styles from '../styling/screens/SingleplayerScreen.module.css'
import { useState, useEffect } from 'react';
import MatchBreakdown from '../model/MatchBreakdown'

import Hangman, { HangmanStand } from "./generic/Hangman";
import WordDisplay from './gameplayScreens/WordDisplay';
import GuessedLetters from './gameplayScreens/GuessedLetters';
import LetterInput from './gameplayScreens/LetterInput';
import GuessButton from './gameplayScreens/GuessButton';

//todo:
//    - 

/**
 * The gameplay screen for singleplayer matches
 * @param {Object} props 
 * @param {MatchBreakdown} props.matchBreakdown The information breakdown of the match to create.
 * Only accepts breakdowns that have the type 'singleplayer'
 * @param {Function} props.beforeStartAction The action to execute before the game starts
 * @returns {JSX.Component}
 */
const SingleplayerScreen = ({ matchBreakdown, beforeStartAction }) => {
   if (matchBreakdown.type !== 'singleplayer') throw new EvalError('Invalid type value, \'singleplayer\' expected.');

   const [hangmanStage, setHangmanStage] = useState(matchBreakdown.matchSettings.numberOfChances);

   const onLoadEvent = async () => {
      await beforeStartAction();
      setHangmanStage(0);
   }

   useEffect(() => {
      onLoadEvent();
   }, []);

   return (
      <>
         <svg viewBox = '-23 -43 125 125' id = {styles.hangman}>
            <Hangman stageShown = {hangmanStage} key = {0} animation = 'bob'/>
            <HangmanStand key = {1} transform = 'translate(0, -35)'/>
         </svg>
         <GuessedLetters id = {styles.guessedLetters} letters = {'observati'}/>
         <WordDisplay id = {styles.wordDisplay}>Test Here</WordDisplay>
         <LetterInput id = {styles.letterInput}/>
         <GuessButton id = {styles.leftGuessButton}/>
         <GuessButton id = {styles.rightGuessButton}/>
      </>
   )
}

export default SingleplayerScreen;
