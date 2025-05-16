import * as styles from '../../styling/Prompts.module.css'
import { useState, useRef, createContext } from 'react';

export class Prompt {
   #onAcceptHandler
   #onRejectHandler
   constructor(promptText){
      /**@type {String} The text or question to prompt the user with*/
      this.promptText = promptText;
      /**@type {String} The text used for the accept button text*/
      this.acceptText = 'Accept';
      /**@type {String} The text used for the reject button text*/
      this.rejectText = 'Reject';
      /**@type {'red' | 'blue' | 'green' | 'white'} The color of the accept button*/
      this.acceptColor = 'blue';
      /**@type {'red' | 'blue' | 'green' | 'white'} The color of the reject button*/
      this.rejectColor = 'red';
   }
   setButtonTexts = (acceptText, rejectText) => {
      this.acceptText = acceptText;
      this.rejectText = rejectText;
      return this;
   }
   setButtonColors = (acceptColor, rejectColor) => {
      this.acceptColor = acceptColor;
      this.rejectColor = rejectColor;
      return this;
   }
   getAcceptHandler = () => this.#onAcceptHandler
   getRejectHandler = () => this.#onRejectHandler

   onAccept = (func = (() => {})) => {
      this.#onAcceptHandler = func;
      return this;
   }
   onReject = (func = (() => {})) => {
      this.#onRejectHandler = func;
      return this;
   }
}

class PromptHandler {
   #stateSetters
   assignStateSetters = (setters) => {this.#stateSetters = setters}

   /**
    * 
    * @param {Prompt} prompt 
    */
   showPrompt = (prompt) => {
      this.#stateSetters.setBackgroundVisibility(styles.backgroundShown);
      this.#stateSetters.setPromptVisibility(styles.promptShown);

      this.#stateSetters.setPromptText(prompt.promptText);
      this.#stateSetters.setAcceptText(prompt.acceptText);
      this.#stateSetters.setRejectText(prompt.rejectText);

      this.#stateSetters.setAcceptColor(prompt.acceptColor);
      this.#stateSetters.setRejectColor(prompt.rejectColor);


      this.#stateSetters.onAcceptHandler.current.func = prompt.getAcceptHandler() ?? (() => {});
      this.#stateSetters.onRejectHandler.current.func = prompt.getRejectHandler() ?? (() => {});
   }

   exitPrompt = () => {
      this.#stateSetters.setBackgroundVisibility(styles.backgroundHidden);
      this.#stateSetters.setPromptVisibility(styles.promptHidden);
   }
}
var promptHandler = new PromptHandler({});


const PromptInterface = () => {
   const [backgroundVisibility, setBackgroundVisibility] = useState(styles.backgroundHidden);
   const [promptVisibility, setPromptVisibility] = useState(styles.promptHidden);

   const [promptText, setPromptText] = useState('<Prompt>');
   const [acceptText, setAcceptText] = useState('<Accept>');
   const [rejectText, setRejectText] = useState('<Reject>');
   const [acceptColor, setAcceptColor] = useState('blue');
   const [rejectColor, setRejectColor] = useState('red');

   const onAcceptHandler = useRef({func: () => {}});
   const onRejectHandler = useRef({func: () => {}});

   const exitPromptHandler = useRef({func: () => {}});

   const stateSetters = useRef({
      setBackgroundVisibility,
      setPromptVisibility,
      setPromptText,
      setAcceptText,
      setRejectText,
      setAcceptColor,
      setRejectColor,
      onAcceptHandler,
      onRejectHandler
   });

   promptHandler.assignStateSetters(stateSetters.current);

   const internalAcceptHandler = async () => {
      promptHandler.exitPrompt();
      await new Promise((resolve, reject) => {
         exitPromptHandler.current.func = () => resolve();
      });
      await onAcceptHandler.current?.func();
   }

   const internalRejectHandler = async () => {
      promptHandler.exitPrompt();
      await new Promise((resolve, reject) => {
         exitPromptHandler.current.func = () => resolve();
      });
      await onRejectHandler.current?.func();
   }

   return (
      <>
         <div id = {styles.promptBackground} className = {backgroundVisibility}/>
         <div id = {styles.promptContainer} className = {promptVisibility} onTransitionEnd = {exitPromptHandler.current.func}>
            <span>{promptText}</span><br/>
            <div/>
            <button onClick = {internalAcceptHandler} className = {styles[acceptColor]}>{acceptText}</button>
            <button onClick = {internalRejectHandler} className = {styles[rejectColor]}>{rejectText}</button>
         </div>
      </>
   )
}

export default PromptInterface;
export const PromptContext = createContext(promptHandler);
