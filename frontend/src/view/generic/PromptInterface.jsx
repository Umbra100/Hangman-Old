import * as styles from '../../styling/Prompts.module.css'
import { useState, useRef, createContext } from 'react';

/**A class for creating and handling new prompts. These are passed to the PromptHandler when using them */
export class Prompt {
   #onAcceptHandler
   #onRejectHandler
   /**
    * A new prompt builder
    * @param {String} promptText The text or inquiry of the prompt
    */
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
   /**
    * Sets the display text for the two choice buttons on the prompt
    * @param {String} acceptText The text displayed on the accept button
    * @param {String} rejectText The text displayed on the reject button
    * @returns {Prompt} The modified object builder
    */
   setButtonTexts = (acceptText, rejectText) => {
      this.acceptText = acceptText;
      this.rejectText = rejectText;
      return this;
   }
   /**
    * Sets the display color for the two choice buttons on the prompt
    * @param {'red' | 'blue' | 'green' | 'white'} acceptColor The color displayed on the accept button
    * @param {'red' | 'blue' | 'green' | 'white'} rejectColor The color displayed on the reject button
    * @returns {Prompt} The modified object builder
    */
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
    * Executes/shows a given prompt to the user
    * @param {Prompt} prompt What prompt to show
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

   /**Starts the exit animation for the prompt screen */
   exitPrompt = () => {
      this.#stateSetters.setBackgroundVisibility(styles.backgroundHidden);
      this.#stateSetters.setPromptVisibility(styles.promptHidden);
   }
}
var promptHandler = new PromptHandler({});

/**The interface used to show and interact with prompts */
const PromptInterface = () => {
   const [backgroundVisibility, setBackgroundVisibility] = useState(styles.backgroundHidden);
   const [promptVisibility, setPromptVisibility] = useState(styles.promptHidden);

   //Prompt content state variables
   const [promptText, setPromptText] = useState('<Prompt>');
   const [acceptText, setAcceptText] = useState('<Accept>');
   const [rejectText, setRejectText] = useState('<Reject>');
   const [acceptColor, setAcceptColor] = useState('blue');
   const [rejectColor, setRejectColor] = useState('red');

   //Handlers for the accept and reject events of the prompt. Overwritten by the given Prompt object for custom callbacks
   const onAcceptHandler = useRef({func: () => {}});
   const onRejectHandler = useRef({func: () => {}});

   const exitPromptHandler = useRef({func: () => {}});

   //Creates an object of those references and state variables to pass to the prompt handler to utilize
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

   //The internal accept handler that the button directly calls. Organizes what to execute when
   const internalAcceptHandler = async () => {
      promptHandler.exitPrompt();
      await new Promise((resolve, reject) => {
         exitPromptHandler.current.func = () => resolve();
      });
      await onAcceptHandler.current?.func();
   }

   //The internal reject handler that the button directly calls. Organizes what to execute when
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

