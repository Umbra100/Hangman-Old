import * as styles from '../styling/views/SingleplayerView.module.css'
import { useState, useEffect, useRef, useContext, memo } from 'react';
import ColorScheme from '../model/ColorScheme';
import MatchBreakdown from '../model/gameRelated/MatchBreakdown'
import { wait } from '../controller/Utilites';

import { TransitionContext } from '../App';
import { PromptContext, Prompt } from './generic/PromptInterface';
import { AlertContext } from './generic/AlertInterface';

import Hangman, { HangmanStand } from "./generic/Hangman";
import WordDisplay from './gameplayViews/WordDisplay';
import GuessedLetters from './gameplayViews/GuessedLetters';
import LetterInput from './gameplayViews/LetterInput';
import GuessButton from './gameplayViews/GuessButton';
import BackButton from './generic/BackButton';
import HintButton from './gameplayViews/HintButton';
import HintDisplay from './gameplayViews/HintDisplay';

//todo:
//    - Add transition to win/loss screen

/**
 * The gameplay screen for singleplayer matches
 * @param {Object} props 
 * @param {MatchBreakdown} props.matchBreakdown The information breakdown of the match to create.
 * Only accepts breakdowns that have the type 'singleplayer'
 * @returns {JSX.Component}
 */
const SingleplayerView = memo(({ matchBreakdown }) => {
   if (matchBreakdown.type !== 'singleplayer') throw new EvalError('Invalid type value, \'singleplayer\' expected.');
   
   //References and state variables for the game
   const matchStarted = useRef(false);
   const letterInput = useRef('');
   const leftButtonRef = useRef(null);

   const [lettersGuessed, setLettersGuessed] = useState([]);
   const [hintsUsed, setHintsUsed] = useState(0);
   const [hangmanStage, setHangmanStage] = useState(matchBreakdown.matchSettings.numberOfChances);
   const [winStatus, setWinStatus] = useState('none');

   //Context sources for transitions, prompts, and input listener handling
   const transitions = useContext(TransitionContext);
   const promptHandler = useContext(PromptContext);
   const alertHandler = useContext(AlertContext);

   //Handler functions for the user input and game logic
   const onHintButtonClicked = () => {
      if (!matchStarted.current) return;
      if (hintsUsed < matchBreakdown.matchSettings.numberOfHints) setHintsUsed(hintsUsed + 1);
   }
   const onLetterInputChange = (value) => {
      letterInput.current = value;
   }
   const onLetterSubmit = () => {
      if (!matchStarted.current) return;

      if (letterInput.current !== ''){
         if (lettersGuessed.indexOf(letterInput.current) == -1){
            if (getIncorrectGuesses().length < matchBreakdown.matchSettings.numberOfChances){
               let copy = [...lettersGuessed];
               copy.push(letterInput.current);

               setLettersGuessed(copy);
            }
         } else {
            alertHandler.notice('You already guessed that letter.');
         }
      }
   }

   //Checks the current game logic and updates a win status variable
   const updateWinStatus = () => {
      
      if (getIncorrectGuesses().length == matchBreakdown.matchSettings.numberOfChances){
         setWinStatus('loss');
      } else {
         let correctGuesses = getCorrectGuesses();
         let letters = matchBreakdown.matchInfo.word.split('');
         let wordCheck = true;

         for (let letter of letters){
            if (correctGuesses.indexOf(letter.toUpperCase()) == -1){
               wordCheck = false;
            }
         }

         if (wordCheck) setWinStatus('win');
      }
   }

   //Iterates through the current guesses and picks out the ones that were correct
   const getCorrectGuesses = () => {
      var correctGuesses = [];
      for (const letter of lettersGuessed){
         if (matchBreakdown.matchInfo.word.toUpperCase().indexOf(letter) !== -1){
            correctGuesses.push(letter);
         }
      }
      
      return correctGuesses;
   }
   //Iterates through the current guesses and picks out the ones that were incorrect
   const getIncorrectGuesses = () => {
      var incorrectGuesses = [];
      for (const letter of lettersGuessed){
         if (matchBreakdown.matchInfo.word.toUpperCase().indexOf(letter) == -1){
            incorrectGuesses.push(letter);
         }
      }

      return incorrectGuesses;
   }

   //Called when the component loads.
   //*Tests the start game delay
   const onLoadEvent = async () => {
      await wait(3000);
      setHangmanStage(0);
      matchStarted.current = true;
   }

   //Calls the onload event
   useEffect(() => {
      onLoadEvent();
   }, []);

   //When the win status variable changes, call the correlated event handler
   useEffect(() => {
      if (winStatus == 'win'){
         onWin();
      } else if (winStatus == 'loss'){
         onLoss();
      }
   }, [winStatus]);
   //When the guess letters state is updated, update win status
   useEffect(updateWinStatus, [lettersGuessed]);

   const onWin = async () => {
      await wait(1000);
      await transitions.fade('EndingView', { winStatus, isSingleplayer: true });
   }

   const onLoss = async () => {
      await wait(1000);
      await transitions.fade('EndingView', { winStatus, isSingleplayer: true });
   }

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
            <Hangman stageShown = {
               (matchStarted.current)
                  ? (getIncorrectGuesses().length <= matchBreakdown.matchSettings.numberOfChances)
                     ? getIncorrectGuesses().length
                     : matchBreakdown.matchSettings.numberOfChances
                  : hangmanStage
            } key = {0} animation = 'bob'/>
            <HangmanStand key = {1} transform = 'translate(0, -35)'/>
         </svg>
         <GuessedLetters id = {styles.guessedLetters} letters = {getIncorrectGuesses()}/>
         <WordDisplay id = {styles.wordDisplay} lettersGuessed = {getCorrectGuesses()} winStatus = {winStatus}>{matchBreakdown.matchInfo.word}</WordDisplay>
         <LetterInput id = {styles.letterInput} onChange = {onLetterInputChange} onLetterSubmit = {() => {leftButtonRef.current.click()}}/>
         <GuessButton id = {styles.leftGuessButton} ref = {leftButtonRef} onClick = {onLetterSubmit}/>
         <GuessButton id = {styles.rightGuessButton} onClick = {onLetterSubmit}/>
         <BackButton isTransparent id = {styles.backButton} onClick = {() => {
            const prompt = new Prompt('Are you sure you want to leave the game?')
               .setButtonTexts('Yes', 'No, Go Back')
               .setButtonColors('blue', 'red')
               .onAccept(async () => {
                  await transitions.fade('GameSettingView', { gameType: 'singleplayer' });
               });
            promptHandler.showPrompt(prompt);
         }}/>
         <HintButton isTransparent hintsLeft = {matchBreakdown.matchSettings.numberOfHints - hintsUsed} onClick = {onHintButtonClicked}/>
         <HintDisplay hints = {matchBreakdown.matchInfo.hints} hintsShown = {hintsUsed} listID = {styles.hintDisplay} labelID = {styles.hintLabel}/>
      </>
   )
})

export default SingleplayerView;
