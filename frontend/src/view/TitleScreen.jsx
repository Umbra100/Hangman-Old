import styles from './styling/TitleScreen.module.css'
import hangmanStyles from './styling/Hangman.module.css'
import { Component } from "react";
import Hangman, { HangmanStand } from "./generic/Hangman";
import Word from "./generic/Word";

class TitleScreen extends Component {
   render(){
      return (
         <>
            <svg viewBox = '0 0 100 110' id = {styles.hangman}>
               <Hangman stage = {9} key = {0} transform = 'translate(8, 35)' className = {hangmanStyles['hangman-animation']}></Hangman>
               <HangmanStand key = {1} transform = 'translate(8, 0)'></HangmanStand>
            </svg>
            <div id = {styles.title}>
               <Word>Hangman</Word>
            </div>
         </>
      )
   }
}

export default TitleScreen
