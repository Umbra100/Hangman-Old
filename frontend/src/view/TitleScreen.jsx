import styles from '../styling/screens/TitleScreen.module.css'
import hangmanStyles from '../styling/Hangman.module.css'
import { Component } from "react";

import Hangman, { HangmanStand } from "./generic/Hangman";
import Word from "./generic/Word";
import ChoiceButton from './titlescreen/ChoiceButton';
import DualMenu from './titlescreen/DualMenu';

const backgroundShapeColors = {
   darkTriangle: 'rgb(100, 138, 253)',
   lightTriangle: 'rgb(135, 165, 255)',
   whiteTriangle: 'rgb(255, 255, 255)'
}

class TitleScreen extends Component {
   render(){
      return (
         <>
            <svg viewBox = '0 0 500 500' className = {styles.backgroundGraphic} style = {{left: '0'}}>
               <path d = 'M 250 0 L 0 150 L 0 0 L 200 0 Z' fill = {backgroundShapeColors.lightTriangle}/>
               <path d = 'M 150 0 L 0 250 L 0 0 L 200 0 Z' fill = {backgroundShapeColors.darkTriangle}/>
               <path d = 'M 100 0 L 0 125 L 0 0 L 200 0 Z' fill = {backgroundShapeColors.whiteTriangle}/>
            </svg>
            <svg viewBox = '0 0 500 500' className = {styles.backgroundGraphic} style = {{right: '0'}}>
               <path d = 'M 350 200 L 250 0 L 500 0 L 500 250 L 350 200 Z' fill = {backgroundShapeColors.lightTriangle}/>
               <path d = 'M 500 400 L 375 0 L 500 0 Z' fill = {backgroundShapeColors.darkTriangle}/>
               <path d = 'M 400 0 L 500 250 L 446 233 L 375 0 Z' fill = {backgroundShapeColors.whiteTriangle}/>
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
            <DualMenu></DualMenu>
         </>
      )
   }
}

export default TitleScreen
