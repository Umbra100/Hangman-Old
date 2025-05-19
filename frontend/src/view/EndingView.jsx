import * as styles from '../styling/views/EndingView.module.css'
import { useState, useContext, memo } from 'react';
import { TransitionContext } from '../App';

const colorAssignments = {
   blue: () => {
      return ['blue1', 'blue2', 'blue3', 'blue4', 'blue5'][Math.floor(Math.random() * 5)];
   },
   red: () => {
      return ['red1', 'red2', 'red3', 'red4', 'red5'][Math.floor(Math.random() * 5)];
   },
   yellow: () => {
      return ['yellow1', 'yellow2', 'yellow3', 'yellow4', 'yellow5'][Math.floor(Math.random() * 5)];
   }
}

/**
 * Creates an individual triangle for the graphic
 * @param {Object} props 
 * @param {'blue' | 'red' | 'yellow'} props.color What color the triangle should be
 * @param {Boolean} props.flipped Whether or not the triangle should be flipped upside down
 * @param {Number} props.scale A scale factor that's applied to the triangle
 * @param {Number} props.animationDelay How long this individual triangle should wait before beginning its animations
 * @returns {JSX.Component}
 */
const Triangle = ({ color, flipped, scale, animationDelay }) => {
   const style = {
      transform: `scaleY(${ flipped ? -1 : 1 })`,
      scale
   }

   return (
      <div className = {styles.triangle} style = {{animationDelay}}>
         <svg viewBox = '0 0 100 100' className = {styles[colorAssignments[color]()]} style = {style}>
            <path d = 'M 0 0 L 100 0 L 50 100 Z'/>
         </svg>
      </div>
   )
}

/**
 * Generates a list of triangles for the graphic segments to utilize
 * @param {Object} props 
 * @param {Number} props.amount How many triangles to generate
 * @param {Boolean} props.flipped Whether the triangles should be flipped upside down
 * @param {Number} props.scale A scale factor applied to each triangle's size
 * @param {'blue' | 'red' | 'yellow'} props.color The color scheme of the triangles
 * @returns {JSX.Component}
 */
const GenerateTriangles = ({ amount, flipped, scale, color }) => {
   var triangles = [];

   //Creates the triangles by calling the <Triangle/> component with different properties
   for (let count = 0; count < amount; count++){
      triangles.push(
         <Triangle 
            color = {color} 
            key = {count} 
            flipped = {flipped} 
            scale = {scale}
            animationDelay = {`${(Math.round(Math.random() * 1200) / 100) - 4}s`}
         />
      )
   }

   return (
      <>
         {...triangles}
      </>
   )
}

/**
 * Creates a row or triangles for the different graphic segments with the proper styling and structure
 * @param {Object} props
 * @param {Number} props.triangleAmount Amount of triangles to have in the row
 * @param {Number} props.triangleScale Scale factor to apply to all triangles in the row
 * @param {'blue' | 'red' | 'yellow'} props.triangleColor The color scheme of the triangles
 * @param {Boolean} props.flipped Whether or not to flip the triangles in the row upside down
 * @param {'center' | 'left' | 'right'} props.orientation What kind of styling to apply for what graphic segment
 * @returns {JSX.Component}
 */
const TriangleRow = ({ triangleAmount, triangleScale, triangleColor, flipped = false, xOffset, yOffsetSpaces = 0, orientation}) => {
   var containerStyle = {};
   var className = '';

   switch (orientation){
      case 'center':
         containerStyle = { top: `${ 2.5 * yOffsetSpaces }vw`, width: `${ 2.5 * triangleAmount }vw` };
         className = styles.centeredRow;
         break;
      case 'left':
         containerStyle = { bottom: `${ 2.5 * yOffsetSpaces }vw`, left: `${xOffset ? 1.25 : 0}vw`, width: `${ 2.5 * triangleAmount + 1}vw` };
         className = styles.leftRow;
         break;
      case 'right':
         containerStyle = { bottom: `${ 2.5 * yOffsetSpaces }vw`, right: `${xOffset ? 1.25 : 0}vw`, width: `${ 2.5 * triangleAmount + 1}vw` };
         className = styles.rightRow;
         break;
   }

   return (
      <div className = {className} style = {containerStyle}>
         <GenerateTriangles amount = {triangleAmount} scale = {triangleScale} color = {triangleColor} flipped = {flipped}/>
      </div>
   )
}

/**
 * Creates a triangle row that made for the center graphic segment
 * @param {Object} props
 * @param {Number} props.triangleAmount Amount of triangles to have in the row
 * @param {Number} props.triangleScale Scale factor to apply to all triangles in the row
 * @param {'blue' | 'red' | 'yellow'} props.triangleColor The color scheme of the triangles
 * @param {Boolean} props.flipped Whether or not to flip the triangles in the row upside down
 * @param {Number} props.yOffsetSpaces How much to offset the row by on the graphic segment
 * @returns {JSX.Component}
 */
const CenteredTriangleRow = (props) => (
   <TriangleRow {...props} orientation = 'center'/>
)

/**
 * Creates a triangle row that made for the left graphic segment
 * @param {Object} props
 * @param {Number} props.triangleAmount Amount of triangles to have in the row
 * @param {Number} props.triangleScale Scale factor to apply to all triangles in the row
 * @param {'blue' | 'red' | 'yellow'} props.triangleColor The color scheme of the triangles
 * @param {Boolean} props.flipped Whether or not to flip the triangles in the row upside down
 * @param {Number} props.yOffsetSpaces How much to offset the row by on the graphic segment
 * @returns {JSX.Component}
 */
const BottomLeftRow = (props) => (
   <TriangleRow {...props} orientation = 'left'/>
)

/**
 * Creates a triangle row that made for the right graphic segment
 * @param {Object} props
 * @param {Number} props.triangleAmount Amount of triangles to have in the row
 * @param {Number} props.triangleScale Scale factor to apply to all triangles in the row
 * @param {'blue' | 'red' | 'yellow'} props.triangleColor The color scheme of the triangles
 * @param {Boolean} props.flipped Whether or not to flip the triangles in the row upside down
 * @param {Number} props.yOffsetSpaces How much to offset the row by on the graphic segment
 * @returns {JSX.Component}
 */
const BottomRightRow = (props) => (
   <TriangleRow {...props} orientation = 'right'/>
)

/**
 * Creates the rematch button
 * @param {Object} props 
 * @param {Function} props.onConfirmed Event handler for when the user confirms a rematch
 * @returns 
 */
const RematchButton = ({ onConfirmed = (() => {}), isSecondPlayerConfirmed = false}) => {
   const [ playerCount, setPlayerCount ] = useState(isSecondPlayerConfirmed ? 1 : 0);
   const [ animationEnabled, setAnimationEnabled ] = useState(true);

   const onTransitionEnd = (event) => {
      if (event.pseudoElement == '::before'){
         const leftCSSValue = getComputedStyle(event.target, '::before').left;
         if (leftCSSValue == '0px'){
            setAnimationEnabled(false);
            setPlayerCount(playerCount + 1);
            setPlayerCount(1);
            onConfirmed();
         }
      }
   }

   return (
      <button 
         id = {styles.rematchButton} 
         className = {styles.button + ' ' + (animationEnabled
            ? styles.animationEnabled
            : styles.animationDisabled
         )} 
         key = {1} 
         onTransitionEnd = {onTransitionEnd}
      >
         <span>Rematch</span>
         <span>{playerCount}/2</span>
      </button>
   )
}

/**
 * The ending view that shows whether the user won, lost or tied
 * @param {Object} props
 * @param {'win' | 'loss' | 'tie'} props.winStatus The winning status of the match
 * @param {Boolean} props.isSingleplayer Whether the match was a singleplayer game or a multiplayer match
 * @returns 
 */
const EndingView = memo(({ winStatus, isSingleplayer = false }) => {
   const transitions = useContext(TransitionContext);

   var centeredRows = [];
   var leftRows = [];
   var rightRows = [];

   var titleText = '';
   var backgroundColor = '';
   switch (winStatus){
      case 'win':
         titleText = 'Winner!';
         backgroundColor = 'blue';
         break;
      case 'loss':
         titleText = 'Loser!';
         backgroundColor = 'red';
         break;
      case 'tie':
         titleText = 'Tie!';
         backgroundColor = 'yellow';
         break;
   }

   //Creates the background graphic
   for (let count = 0; count < 40; count++){
      if (count < 20){
         const bottomRowProps = {
            triangleAmount: 20 - count,
            triangleScale: (1 / 20) * (20 - count),
            triangleColor: backgroundColor,
            flipped: count % 2 == 0,
            yOffsetSpaces: Math.floor(count / 2),
            xOffset: count % 2 == 1
         }
         leftRows.push(<BottomLeftRow {...bottomRowProps} key = {count}/>);
         rightRows.push(<BottomRightRow {...bottomRowProps} key = {count}/>);
      }

      centeredRows.push(
         <CenteredTriangleRow 
            triangleAmount = {40 - count} 
            triangleScale = {(1 / 40) * (40 - count)}
            triangleColor = {backgroundColor}
            flipped = {count % 2 == 1} 
            yOffsetSpaces={Math.floor(count / 2)}
            key = {count}
         />
      )
   }

   const onMainMenuButtonClick = async () => {
      await transitions.fade('TitleView');
   }

   var buttons = [
      <button id = {styles.mainMenuButton} className = {styles.button} key = {0} onClick = {onMainMenuButtonClick}>Main Menu</button>
   ]
   if (!isSingleplayer) buttons.push(
      <RematchButton key = {1}/>
   );

   return (
      <>
         <div id = {styles.title} key = {0}>{titleText}</div>
         <div id = {styles.buttonContainer} key = {1}>
            {...buttons}
         </div>
         <div id = 'centerTriangleStructure' key = {2}>
            {...centeredRows}
         </div>
         <div id = 'leftTriangleStructure' key = {3}>
            {...leftRows}
         </div>
         <div id = 'rightTriangleStructure' key = {4}>
            {...rightRows}
         </div>
      </>
   )
})

export default EndingView;
