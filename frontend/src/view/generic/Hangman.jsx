import Color from "../../model/Color";

//An object containing the raw SVG model data for the hangman and the stand.
const SVGModel = {
   hangman: {
      head: 'M 20 0 a 1.5 1.5 90 0 0 0 18 a 1.5 1.5 90 0 0 0 -18 z',
      torso: 'M 21.5, 21.5 a 1.5 1.5 90 0 0 -3 0 l 0 27 a 1.5 1.5 90 0 0 3 0 l 0 -27 z',
      rightArm: 'M 14 22.5 c 1.5 -1.5 3 0 1.5 1.5 l -10.5 10.5 c -1.5 1.5 -3 0 -1.5 -1.5 l 10.5 -10.5 z',
      leftArm: 'M 26 22.5 l 0 0 c -1.5 -1.5 -3 0 -1.5 1.5 l 10.5 10.5 c 1.5 1.5 3 0 1.5 -1.5 l -10.5 -10.5 z',
      rightLeg: 'M 14 50.5 c 1.5 -1.5 3 0 1.5 1.5 l -12 18 c -1.5 1.5 -3 0 -1.5 -1.5 l 12 -18 z',
      leftLeg: 'M 26 50.5 c -1.5 -1.5 -3 0 -1.5 1.5 l 12 18 c 1.5 1.5 3 0 1.5 -1.5 l -12 -18 z'
   },
   hangmanClothes: {
      hat: 'M 31 6 a 1 1 0 0 0 -22 3 l -6 2 a 1 1 0 0 0 1 3 l 27 -8 Z',
      shirt: 'M 16 18 c 2 2 6 2 8 0 l 7 7 c 0.5 0.5 0.5 0.5 0 1 l -3 3 c -0.5 0.5 -0.5 0.5 -1 0 l -3 -3 l 0 12 c 0 1 0 1 -1 1 l -6 0 c -1 0 -1 0 -1 -1 l 0 -12 l -3 3 c -0.5 0.5 -0.5 0.5 -1 0 l -3 -3 c -0.5 -0.5 -0.5 -0.5 0 -1 l 7 -7 Z',
      pants: 'M 16 39 l 8 0 l 0 4 c 0 0.4 0.3 2 1 3 l 13 19 c 0.7 1 0.9 1 0 2 l -2 2 c -1.1 1 -1.3 1 -2 0 l -14 -20 l -14 20 c -0.8 1 -1 1 -2 0 l -2 -2 c -0.9 -1 -0.7 -1 0 -2 l 13 -19 c 0.7 -1 1 -2.6 1 -3 l 0 -4 Z'
   },
   stand: 'M 23 0 c -5 0 -6 1 -6 6 l 0 19 l 3 3 l 3 -3 l 0 -16 c 0 -2 1 -3 3 -3 l 38 0 c 2 0 3 1 3 3 l 0 75 l 3 3 l 3 -3 l 0 -78 c 0 -5 -1 -6 -6 -6 l -44 0 z'
}

/**
 * Creates the hangman svg path element contained inside a <g> tag
 * @param {Object} properties The properties for the hangman model
 * @param {number} properties.stage What stage the hangman is at, meaning what parts of the body it should show.
 *    0 = Nothing
 *    6 = Full body
 *    9 = Full body + clothing
 * @param {Color} [properties.fillColor] The fill color of the model
 * @param {Color} [properties.strokeColor] The stroke color of the model
 * @param {string} [properties.strokeWidth] The stroke width of the model (in CSS form)
 * @returns {JSX.Element}
 */
const Hangman = (properties) => {
   const {
      stage = 9, 
      fillColor = new Color(104, 89, 133), 
      strokeColor = new Color(255, 255, 255), 
      strokeWidth = '1px'
   } = properties;

   var models = [];
   var svgElements = [];
   const style = {fill: fillColor.createStyleString()};
   const strokeStyle = {
      fill: style.fill,
      stroke: strokeColor.createStyleString(),
      strokeWidth: strokeWidth
   }
   
   //Adds all the model data to the models array
   for (let manModel in SVGModel.hangman){
      models.push(SVGModel.hangman[manModel]);
   }
   for (let clothesModel in SVGModel.hangmanClothes){
      models.push(SVGModel.hangmanClothes[clothesModel]);
   }

   //Converts all the svg raw model from models into useable html elements
   for (let index = 0; index < stage; index++){
      svgElements.push(
         <path d = {models[index]} key = {index} style = {
            (index > 5)
               ? strokeStyle
               : style
         }/>
      )
   }

   return (
      <g {...properties}>
         {...svgElements}
      </g>
   )
}

/**
 * Creates the hangman stand svg path element
 * @param {Object} properties The properties for the stand model
 * @param {Color} [properties.fillColor] The fill color of the model
 * @param {Color} [properties.strokeColor] The stroke color of the model
 * @param {string} [properties.strokeWidth] The stroke width of the model (in CSS form)
 * @returns {JSX.Element} The stand path element
 */
export const HangmanStand = (properties) => {
   const {fillColor = new Color(45, 33, 48), strokeColor, strokeWidth} = properties;

   const model = SVGModel.stand;
   var style = {fill: fillColor.createStyleString()};

   //If these properties exist, then put them in the style object
   if (strokeColor !== undefined) style.stroke = strokeColor.createStyleString();
   if (strokeWidth !== undefined) style.strokeWidth = strokeWidth;

   return (
      <path d = {model} style = {style} {...properties}/>
   )
}

export default Hangman
