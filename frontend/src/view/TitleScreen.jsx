import styles from './styling/TitleScreen.module.css'
import { Component } from "react";
import Hangman, { HangmanStand } from "./generic/Hangman";
import Word from "./generic/Word";

class TitleScreen extends Component {
   render(){
      return (
         <>
            <svg viewBox = '0 0 100 100' id = {styles.hangman}>
               <Hangman stage = {6} key = {0} transform = 'translate(0, 30)'></Hangman>
               <HangmanStand key = {1}></HangmanStand>
            </svg>
            <div id = {styles.title}>
               <Word>Hangman</Word>
            </div>
         </>
      )
   }
}

export default TitleScreen
