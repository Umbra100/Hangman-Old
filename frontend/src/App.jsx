import { useState, createContext, useEffect, useContext } from "react"
import UsernameScreen from "./view/UsernameScreen"
import TitleScreen from './view/TitleScreen'
import GameSettingsScreen from './view/GameSettingsScreen'
import LoadingScreen from "./view/LoadingScreen"
import MatchesScreen from "./view/MatchesScreen"
import SingleplayerScreen from "./view/SingleplayerScreen"

import User from "./model/User"
import { sendPOSTRequest } from "./controller/Utilites"

import AlertInterface from "./view/generic/AlertInterface"
import PromptInterface from "./view/generic/PromptInterface"
//todo - delete this
import { PromptContext, Prompt } from "./view/generic/PromptInterface"

import matchBreakdown from './model/samplePackets/matchBreakdown.json'

const clientUser = new User(null, null, crypto.randomUUID());
export const SenderContext = createContext(clientUser);

const mainURL = 'http://localhost:8888';
export const URLContext = createContext(mainURL);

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
var fadeStatus = null;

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

class FadeState {
   constructor(state){
      /**@type {String} */
      this.value = state[0];
      /**@type {Function} */
      this.setValue = state[1];
   }
}

//Context object holding all the transition functions for the app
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
   },

   fade: async (to, beforeRender = () => {}) => {
      fadeStatus.setValue('coverShown');
      await new Promise((resolve,reject) => {
         fadeCallback = () => {
            resolve();
         }
      });
      await beforeRender();
      slides[slideOrder[1]].setContentState(getScreenRender(to));
      
      fadeStatus.setValue('coverHidden');
      await new Promise((resolve, reject) => {
         fadeCallback = () => {
            resolve();
         }
      })
      console.log('Fade over!');
   }
};
var fadeCallback = () => {}

//Creates the screen JSX component based on a string given. This is ued for the transitions
const getScreenRender = (componentName) => {
   var content = '';
   switch(componentName){
      case 'None':
         break;
      case 'UsernameScreen':
         content = <UsernameScreen/>;
         break;
      case 'TitleScreen':
         content = <TitleScreen/>
         break;
      case 'GameSettingScreen-Single':
         content = <GameSettingsScreen gameType = 'singleplayer'/>
         break;
      case 'GameSettingScreen-Join'://
         content = <GameSettingsScreen gameType = 'multiplayer'/>
         break;
      case 'MatchListings':
         content = <MatchesScreen/>
         break;
      case 'LoadingScreen-Connect':
         content = <LoadingScreen 
            //todo - Put Websocket connect function here
            onCompletion = {() => transitions.slideRight('MatchListings')}
            task = {new Promise((resolve, reject) => setTimeout(resolve, 3000))}
         >Connecting to Server</LoadingScreen>
         break;
      case 'SingleplayerScreen':
         //todo - Put request for word/match breakdown
         content = <SingleplayerScreen matchBreakdown = {matchBreakdown}/>
   }
   return content;
};

//The main app screen
const App = () => {
   //Triggers when a transition ends. This makes the slides decide whether ot not to delete itself.
   const selfDeleteEvent = (slideSelector) => {
      if (slides[slideSelector].deletionState){
         (async () => {
            await new Promise((resolve,reject) => setTimeout(resolve, 350));
            slides[slideSelector].setContentState(getScreenRender('None'));
            slides[slideSelector].setDeletionState(false);
         })();
      }
   }

   const StartingScreen = () => getScreenRender('UsernameScreen');
   // const StartingScreen = () => <SingleplayerScreen matchBreakdown = {matchBreakdown} beforeStartAction = {() => {
   //    return new Promise((resolve, reject) => {
   //       setTimeout(resolve, 3000);
   //    });
   // }}/>;

   slides.slideOne = new SlideState('slideOne', useState('slideLeft'), useState(<></>), useState(false));
   slides.slideTwo = new SlideState('slideTwo', useState('slideMiddle'), useState(<StartingScreen/>), useState(false));
   slides.slideThree = new SlideState('slideThree', useState('slideRight'), useState(<></>), useState(false));
   fadeStatus = new FadeState(useState('forceHidden'));

   useEffect(() => {
      window.addEventListener('unload', async () => sendPOSTRequest(mainURL + '/close', clientUser.browserID));
   }, [])

   const promptHandler = useContext(PromptContext);

   return (
      <>
         <AlertInterface/>
         <PromptInterface/>
         <div id = 'fadeCover' className = {fadeStatus.value} onAnimationEnd = {fadeCallback}/>
         <section id = 'slideOne' className = {slides.slideOne.classState} onTransitionEnd = {() => {selfDeleteEvent('slideOne')}}>
            {slides.slideOne.contentState}
         </section>
         <section id = 'slideTwo' className  = {slides.slideTwo.classState} onTransitionEnd = {() => {selfDeleteEvent('slideTwo')}}>
            {slides.slideTwo.contentState}
         </section>
         <section id = 'slideThree' className = {slides.slideThree.classState} onTransitionEnd = {() => {selfDeleteEvent('slideThree')}}>
            {slides.slideThree.contentState}
         </section>
         <button style = {{width: '10vw', height: '10vw', position: 'absolute'}} onClick = {() => {
            var prompt = new Prompt("Are you sure you want to do this?")
               .setButtonTexts('Yes', 'No, Go Back')
               .onAccept(() => {console.log('accept!')})
               .onReject(() => {console.log('reject!')});
            promptHandler.showPrompt(prompt);
         }}>test</button>
      </>
   )
}

export default App;
export const TransitionContext = createContext(transitions);
