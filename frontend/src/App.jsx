import { useState } from "react";
import UsernameScreen from "./view/UsernameScreen";
import TitleScreen from './view/TitleScreen'
import GameSettingsScreen from './view/GameSettingsScreen'
import LoadingScreen from "./view/LoadingScreen";

/**
 * @typedef {Object} SlidesTracker
 * @property {SlideState} slideOne
 * @property {SlideState} slideTwo
 * @property {SlideState} slideThree
 * 
 * @type {SlidesTracker}
 */
var slides = {slideOne: null, slideTwo: null, slideThree: null};
var slideOrder = ['slideOne', 'slideTwo', 'slideThree'];
//A class object to keep track of the changing section slide properties for transitions
class SlideState {
   name
   classState
   contentState
   deletionState
   #setClassState
   #setContentState
   #setDeletionState
   constructor(name, classState, contentState, deletionState){
      this.name = name;
      this.classState = classState[0];
      this.contentState = contentState[0];
      this.deletionState = deletionState[0]
      this.#setClassState = classState[1];
      this.#setContentState = contentState[1];
      this.#setDeletionState = deletionState[1];
   }

   setClassState = (arg) => this.#setClassState(arg)
   setContentState = (arg) => this.#setContentState(arg)
   setDeletionState = (arg) => this.#setDeletionState(arg)
}

//The main app screen
const App = () => {
   //Object holding all the transition functions for the app
   const transitions = {
      //Transitions to a slide screen by creating a slide animation that moves right
      slideRight: (to) => {
         slides[slideOrder[0]].setContentState(getScreenRender('None'));
         slides[slideOrder[0]].setClassState('slideRight');

         slides[slideOrder[1]].setClassState('slideLeft');
         slides[slideOrder[1]].setDeletionState(true);
         
         slides[slideOrder[2]].setContentState(getScreenRender(to));
         slides[slideOrder[2]].setClassState('slideMiddle');

         slideOrder.push(slideOrder.shift());
      },
      //Transitions to a slide screen by creating a slide animation that moves left
      slideLeft: (to) => {
         slides[slideOrder[0]].setContentState(getScreenRender(to));
         slides[slideOrder[0]].setClassState('slideMiddle');

         slides[slideOrder[1]].setClassState('slideRight');
         
         slides[slideOrder[2]].setContentState(getScreenRender('None'));
         slides[slideOrder[2]].setClassState('slideLeft');

         slideOrder.unshift(slideOrder.pop());
      }
   }

   //Creates the screen JSX component based on a string given. This is ued for the transitions
   const getScreenRender = (componentName) => {
      var content = '';
      switch(componentName){
         case 'None':
            break;
         case 'UsernameScreen':
            content = <UsernameScreen transitions = {transitions}/>;
            break;
         case 'TitleScreen':
            content = <TitleScreen transitions = {transitions}/>
            break;
         case 'GameSettingScreen-Single':
            content = <GameSettingsScreen gameType = 'singleplayer' transitions = {transitions}/>
            break;
         case 'GameSettingScreen-Multi'://
            content = <GameSettingsScreen gameType = 'multiplayer' transitions = {transitions}/>
            break;
         case 'LoadingScreen-Connect':
            content = <LoadingScreen 
               //todo - Put Websocket connect function here
               onCompletion = {() => transitions.slideRight('UsernameScreen')}
               task = {new Promise((resolve, reject) => setTimeout(resolve, 3000))}
            >Connecting to Server</LoadingScreen>
            break;
      }
      return content;
   }

   //Triggers when a transition ends. This makes the slides decide whether ot not to delete itself.
   const selfDeleteEvent = (slideSelector) => {
      if (slides[slideSelector].deletionState){
         (async () => {
            await new Promise((resolve,reject) => setTimeout(resolve, 500));
            slides[slideSelector].setContentState(getScreenRender('None'));
            slides[slideSelector].setDeletionState(false);
         })();
      }
   }

   const StartingScreen = () => getScreenRender('UsernameScreen');
   // const StartingScreen = () => <LoadingScreen onCompletion = {() => {}}>Loading</LoadingScreen>

   slides.slideOne = new SlideState('slideOne', useState('slideLeft'), useState(<></>), useState(false));
   slides.slideTwo = new SlideState('slideTwo', useState('slideMiddle'), useState(<StartingScreen/>), useState(false));
   slides.slideThree = new SlideState('slideThree', useState('slideRight'), useState(<></>), useState(false))

   return (
      <>
         <section id = 'slideOne' className = {slides.slideOne.classState} onTransitionEnd = {() => {selfDeleteEvent('slideOne')}}>
            {slides.slideOne.contentState}
         </section>
         <section id = 'slideTwo' className  = {slides.slideTwo.classState} onTransitionEnd = {() => {selfDeleteEvent('slideTwo')}}>
            {slides.slideTwo.contentState}
         </section>
         <section id = 'slideThree' className = {slides.slideThree.classState} onTransitionEnd = {() => {selfDeleteEvent('slideThree')}}>
            {slides.slideThree.contentState}
         </section>
      </>
   )
}

export default App;
