import { useState } from "react";
import UsernameScreen from "./view/UsernameScreen";
import TitleScreen from './view/TitleScreen'

/**
 * @typedef {object} SlideState
 * @property {string} name
 * @property {string} slideClass
 * @property {function} setSlideClass
 * @property {JSX.ReactComponent} slideContent
 * @property {function} setSlideContent
 */

/**@type {SlideState[]} */
var slides = [{}, {}, {}];

const App = () => {
   const transitionRight = (to) => {
      slides[0].setSlideContent(getScreenRender('none'));
      slides[0].setSlideClass('slideRight');

      slides[1].setSlideClass('slideLeft');

      slides[2].setSlideContent(getScreenRender(to));
      slides[2].setSlideClass('slideMiddle');
   }

   const getScreenRender = (componentName) => {
      var content = '';
      switch(componentName){
         case 'None':
            break;
         case 'UsernameScreen':
            content = <UsernameScreen transitionRight = {transitionRight}/>;
            break;
         case 'TitleScreen':
            content = <TitleScreen/>
            break;
      }
      return content;
   }

   const [slideOneClass, setSlideOneClass] = useState('slideLeft');
   const [slideTwoClass, setSlideTwoClass] = useState('slideMiddle');
   const [slideThreeClass, setSlideThreeClass] = useState('slideRight');

   const [slideOneContent, setSlideOneContent] = useState(<></>);
   const [slideTwoContent, setSlideTwoContent] = useState(<UsernameScreen transitionRight = {transitionRight}/>);
   const [slideThreeContent, setSlideThreeContent] = useState(<TitleScreen/>);

   slides[0] = {name: 'slideOne', slideClass: slideOneClass, setSlideClass: setSlideOneClass, slideContent: slideOneContent, setSlideContent: setSlideOneContent};
   slides[1] = {name: 'slideTwo', slideClass: slideTwoClass, setSlideClass: setSlideTwoClass, slideContent: slideTwoContent, setSlideContent: setSlideTwoContent};
   slides[2] = {name: 'slideThree', slideClass: slideThreeClass, setSlideClass: setSlideThreeClass, slideContent: slideThreeContent, setSlideContent: setSlideThreeContent};

   return (
      <>
         <section id = 'slideOne' className = {slideOneClass}>
            {slideOneContent}
         </section>
         <section id = 'slideTwo' className  = {slideTwoClass}>
            {slideTwoContent}
         </section>
         <section id = 'slideThree' className = {slideThreeClass}>
            {slideThreeContent}
         </section>
      </>
   )
}

export default App;
