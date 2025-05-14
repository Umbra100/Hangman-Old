import * as styles from '../styling/screens/SingleplayerScreen.module.css'
import { useState, useEffect, useRef } from 'react';
import ColorScheme from '../model/ColorScheme';
import MatchBreakdown from '../model/MatchBreakdown'

import Hangman, { HangmanStand } from "./generic/Hangman";
import WordDisplay from './gameplayScreens/WordDisplay';
import GuessedLetters from './gameplayScreens/GuessedLetters';
import LetterInput from './gameplayScreens/LetterInput';
import GuessButton from './gameplayScreens/GuessButton';
import BackButton from './generic/BackButton';
import HintButton from './gameplayScreens/HintButton';
import HintDisplay from './gameplayScreens/HintDisplay';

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

   const matchStarted = useRef(false);
   const [hangmanStage, setHangmanStage] = useState(matchBreakdown.matchSettings.numberOfChances);

   const [hintsUsed, setHintsUsed] = useState(0);

   const onHintButtonClicked = () => {
      if (!matchStarted.current) return;
      if (hintsUsed < matchBreakdown.matchSettings.numberOfHints) setHintsUsed(hintsUsed + 1);
   }

   const onLoadEvent = async () => {
      await beforeStartAction();
      setHangmanStage(0);
      matchStarted.current = true;
   }

   useEffect(() => {
      onLoadEvent();
   }, []);

   return (
      <>
         <svg viewBox = '0 0 500 500' className = {styles.backgroundGraphic} style = {{left: '0'}}>
            <path d = 'M 0 0 L 0 375 L 125 0 Z' fill = {ColorScheme.triangles.dark}/>
            <path d = 'M 0 0 L 0 375 L 50 1 Z' fill = {ColorScheme.triangles.white}/>
            <path d = 'M 0 0 L 0 75 L 75 0 Z' fill = {ColorScheme.triangles.light}/>
            <path d = 'M 150 0 L 225 0 L 0 150 L 0 112.5 Z' fill = {ColorScheme.triangles.light}/>
         </svg>
         <svg viewBox = '85 83 215 215' className = {styles.backgroundGraphic} style = {{right: '0', bottom: '0'}}>
            <path d = 'M 300 300 L 75 300 L 300 262.5 Z' fill = {ColorScheme.triangles.dark}/>
            <path d = 'M 300 300 L 150 300 L 300 225 Z' fill = {ColorScheme.triangles.light}/>
            <path d = 'M 300 300 L 300 200 L 250 300 Z' fill = {ColorScheme.triangles.white}/>
         </svg>
         <svg viewBox = '-23 -43 125 125' id = {styles.hangman}>
            <Hangman stageShown = {hangmanStage} key = {0} animation = 'bob'/>
            <HangmanStand key = {1} transform = 'translate(0, -35)'/>
         </svg>
         <GuessedLetters id = {styles.guessedLetters} letters = {'observati'}/>
         <WordDisplay id = {styles.wordDisplay}>Test Here</WordDisplay>
         <LetterInput id = {styles.letterInput}/>
         <GuessButton id = {styles.leftGuessButton}/>
         <GuessButton id = {styles.rightGuessButton}/>
         <BackButton isTransparent id = {styles.backButton}/>
         <HintButton isTransparent hintsLeft = {matchBreakdown.matchSettings.numberOfHints - hintsUsed} onClick = {onHintButtonClicked}/>
         <HintDisplay hints = {matchBreakdown.matchInfo.hints} hintsShown = {hintsUsed} listID = {styles.hintDisplay} labelID = {styles.hintLabel}/>
      </>
   )
}

export default SingleplayerScreen;
