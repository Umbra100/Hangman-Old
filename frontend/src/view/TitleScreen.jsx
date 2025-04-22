import styles from '../styling/screens/TitleScreen.module.css'
import hangmanStyles from './styling/Hangman.module.css'
import { Component } from "react";

import Hangman, { HangmanStand } from "./generic/Hangman";
import Word from "./generic/Word";
import ChoiceButton from './titlescreen/ChoiceButton';

const backgroundShapeColors = {
   darkTriangle: 'rgb(100, 138, 253)',
   lightTriangle: 'rgb(135, 165, 255)',
   whiteTriangle: 'rgb(255, 255, 255)'
}

class TitleScreen extends Component {
   render(){
      return (
         <>
            <svg id = {styles.backgroundGraphic}>
               <path d = 'M 250 0 L 0 150 L 0 0 L 200 0' fill = {backgroundShapeColors.lightTriangle}/>
               <path d = 'M 150 0 L 0 250 L 0 0 L 200 0' fill = {backgroundShapeColors.darkTriangle}/>
               <path d = 'M 100 0 L 0 125 L 0 0 L 200 0' fill = {backgroundShapeColors.whiteTriangle}/>
            </svg>
            <svg viewBox = '0 0 100 110' id = {styles.hangman}>
               <Hangman stage = {9} key = {0} transform = 'translate(8, 35)' className = {hangmanStyles['hangman-animation']}></Hangman>
               <HangmanStand key = {1} transform = 'translate(8, 0)'></HangmanStand>
            </svg>
            <div id = {styles.title}>
               <Word>Hangman</Word>
            </div>

            <ChoiceButton buttonVersion = 'single'>Single</ChoiceButton>
            <ChoiceButton buttonVersion = 'dual'>Dual</ChoiceButton>
         </>
      )
   }
}

export default TitleScreen
