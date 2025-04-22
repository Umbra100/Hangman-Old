import { Component } from "react";
import styles from '../../styling/screens/TitleScreen.module.css'

class DualChoiceButton extends Component {
   #text
   #buttonVersion

   /**
    * 
    * @param {object} props 
    * @param {'host' | 'join'} props.buttonVersion
    */
   constructor(props){
      super();
      this.#text = props.children;
      this.#buttonVersion = props.buttonVersion
   }

   render(){
      return (
         <button className = 'dualChoiceButton' id = {styles[`dualChoiceButton-${this.#buttonVersion}`]}>
            {this.#text}
         </button>
      )
   }
}

export default DualChoiceButton;
