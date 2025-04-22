import { Component } from "react";
import styles from '../../styling/screens/TitleScreen.module.css'

class ChoiceButton extends Component {
   #props
   #text
   #buttonVersion
   /**
    * Creates the button component used for choosing between single and dual hangman games
    * @param {object} props 
    * @param {string} props.children the inner text of the button
    * @param {"single" | "dual"} props.buttonVersion Decides which style of button to create based on this
    */
   constructor(props){
      super(props);
      this.#text = props.children;
      this.#buttonVersion = props.buttonVersion

      var propsCopy = JSON.parse(JSON.stringify(props));
      delete propsCopy.buttonVersion;

      this.#props = propsCopy;
   }

   render(){
      return (
         <button className = {styles.choiceButton} id = {styles[this.#buttonVersion]} {...this.#props}>{this.#text}</button>
      )
   }
}

export default ChoiceButton;
