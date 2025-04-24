import { useState } from "react";
import UsernameScreen from "./view/UsernameScreen";
import TitleScreen from './view/TitleScreen'
import GameSettingsScreen from './view/GameSettingsScreen'
import LoadingScreen from "./view/LoadingScreen";

var slides = {slideOne: null, slideTwo: null, slideThree: null};
var slideOrder = ['slideOne', 'slideTwo', 'slideThree'];

class SlideState {
   name
   classState
   contentState
   #setClassState
   #setContentState
   constructor(name, classState, contentState){
      this.name = name;
      this.classState = classState[0];
      this.contentState = contentState[0];
      this.#setClassState = classState[1];
      this.#setContentState = contentState[1];
   }

   setClassState = (arg) => this.#setClassState(arg)
   setContentState = (arg) => this.#setContentState(arg)
}

const App = () => {
   const transitions = {
      slideRight: (to) => {
         slides[slideOrder[0]].setContentState(getScreenRender('None'));
         slides[slideOrder[0]].setClassState('slideRight');

         slides[slideOrder[1]].setClassState('slideLeft');
         
         slides[slideOrder[2]].setContentState(getScreenRender(to));
         slides[slideOrder[2]].setClassState('slideMiddle');

         slideOrder.push(slideOrder.shift());
      },
      
      slideLeft: (to) => {
         slides[slideOrder[0]].setContentState(getScreenRender(to));
         slides[slideOrder[0]].setClassState('slideMiddle');

         slides[slideOrder[1]].setClassState('slideRight');
         
         slides[slideOrder[2]].setContentState(getScreenRender('None'));
         slides[slideOrder[2]].setClassState('slideLeft');

         slideOrder.unshift(slideOrder.pop());
      }
   }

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
      }
      return content;
   }

   // const StartingScreen = () => getScreenRender('UsernameScreen');
   const StartingScreen = () => <LoadingScreen
      task = {new Promise((resolve, reject) => {
         setTimeout(resolve, 3000);
      })}
      onCompletion = {() => {console.log('Done!')}}
   >Waiting for opponent...</LoadingScreen>;

   slides.slideOne = new SlideState('slideOne', useState('slideLeft'), useState(<></>));
   slides.slideTwo = new SlideState('slideTwo', useState('slideMiddle'), useState(<StartingScreen/>));
   slides.slideThree = new SlideState('slideThree', useState('slideRight'), useState(<></>))

   return (
      <>
         <section id = 'slideOne' className = {slides.slideOne.classState}>
            {slides.slideOne.contentState}
         </section>
         <section id = 'slideTwo' className  = {slides.slideTwo.classState}>
            {slides.slideTwo.contentState}
         </section>
         <section id = 'slideThree' className = {slides.slideThree.classState}>
            {slides.slideThree.contentState}
         </section>
      </>
   )
}

export default App;
