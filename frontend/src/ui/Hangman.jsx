const SVGModel = {
   hangman: {
      head: 'M 20 32 a 1.5 1.5 90 0 0 0 18 a 1.5 1.5 90 0 0 0 -18 z',
      torso: 'M 21.5, 53.5 a 1.5 1.5 90 0 0 -3 0 l 0 27 a 1.5 1.5 90 0 0 3 0 l 0 -27 z',
      rightArm: 'M 14 54.5 c 1.5 -1.5 3 0 1.5 1.5 l -10.5 10.5 c -1.5 1.5 -3 0 -1.5 -1.5 l 10.5 -10.5 z',
      leftArm: 'M 26 54.5 l 0 0 c -1.5 -1.5 -3 0 -1.5 1.5 l 10.5 10.5 c 1.5 1.5 3 0 1.5 -1.5 l -10.5 -10.5 z',
      rightLeg: 'M 14 82.5 c 1.5 -1.5 3 0 1.5 1.5 l -12 18 c -1.5 1.5 -3 0 -1.5 -1.5 l 12 -18 z',
      leftLeg: 'M 26 82.5 c -1.5 -1.5 -3 0 -1.5 1.5 l 12 18 c 1.5 1.5 3 0 1.5 -1.5 l -12 -18 z'
   },
   hangmanClothes: {
      hat: 'M 31 38 a 1 1 0 0 0 -22 3 l -6 2 a 1 1 0 0 0 1 3 l 27 -8 Z',
      shirt: 'M 16 50 c 2 2 6 2 8 0 l 7 7 c 0.5 0.5 0.5 0.5 0 1 l -3 3 c -0.5 0.5 -0.5 0.5 -1 0 l -3 -3 l 0 12 c 0 1 0 1 -1 1 l -6 0 c -1 0 -1 0 -1 -1 l 0 -12 l -3 3 c -0.5 0.5 -0.5 0.5 -1 0 l -3 -3 c -0.5 -0.5 -0.5 -0.5 0 -1 l 7 -7 Z',
      pants: 'M 16 71 l 8 0 l 0 4 c 0 0.4 0.3 2 1 3 l 13 19 c 0.7 1 0.9 1 0 2 l -2 2 c -1.1 1 -1.3 1 -2 0 l -14 -20 l -14 20 c -0.8 1 -1 1 -2 0 l -2 -2 c -0.9 -1 -0.7 -1 0 -2 l 13 -19 c 0.7 -1 1 -2.6 1 -3 l 0 -4 Z'
   },
   stand: 'M 23 0 c -5 0 -6 1 -6 6 l 0 19 l 3 3 l 3 -3 l 0 -16 c 0 -2 1 -3 3 -3 l 38 0 c 2 0 3 1 3 3 l 0 75 l 3 3 l 3 -3 l 0 -78 c 0 -5 -1 -6 -6 -6 l -44 0 z'
}

const Hangman = ({stage, color}) => {
   var svgElements = [];

   //Adds all the model data to the models array
   for (let manModel in SVGModel.hangman){
      let model = SVGModel.hangman[manModel];
      svgElements.push(
         <path d = {model}/>
      )
   }
   for (let clothesModel in SVGModel.hangmanClothes){
      models.push(SVGModel.hangmanClothes[clothesModel]);
   }

   return (
      <div></div>
   )
}

export default Hangman
