import * as styles from '../styling/views/EndingView.module.css'

/**
 * Creates an individual triangle for the graphic
 * @param {Object} props 
 * @param {'blue0' | 'blue1' | 'blue2' | 'blue3' | 'blue4'} props.triangleColor What color the triangle should be
 * @param {Boolean} props.flipped Whether or not the triangle should be flipped upside down
 * @param {Number} props.scale A scale factor that's applied to the triangle
 * @param {Number} props.animationDelay How long this individual triangle should wait before beginning its animations
 * @returns {JSX.Component}
 */
const Triangle = ({ triangleColor, flipped, scale, animationDelay }) => {
   const style = {
      transform: `scaleY(${ flipped ? -1 : 1 })`,
      scale
   }

   return (
      <div className = {styles.triangle} style = {{animationDelay}}>
         <svg viewBox = '0 0 100 100' className = {styles[triangleColor]} style = {style}>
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
 * @returns {JSX.Component}
 */
const GenerateTriangles = ({ amount, flipped, scale }) => {
   var triangles = [];

   //Creates the triangles by calling the <Triangle/> component with different properties
   for (let count = 0; count < amount; count++){
      let color = ['blue0', 'blue1', 'blue2', 'blue3', 'blue4'][Math.floor(Math.random() * 5)];
      triangles.push(
         <Triangle 
            triangleColor = {color} 
            key = {count} 
            flipped = {flipped} 
            scale = {scale}
            animationDelay = {`${Math.round(Math.random() * 800) / 100}s`}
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
 * @param {Boolean} props.flipped Whether or not to flip the triangles in the row upside down
 * @param {'center' | 'left' | 'right'} props.orientation What kind of styling to apply for what graphic segment
 * @returns {JSX.Component}
 */
const TriangleRow = ({ triangleAmount, triangleScale, flipped = false, xOffset, yOffsetSpaces = 0, orientation}) => {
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
         <GenerateTriangles amount = {triangleAmount} scale = {triangleScale} flipped = {flipped}/>
      </div>
   )
}

/**
 * Creates a triangle row that made for the center graphic segment
 * @param {Object} props
 * @param {Number} props.triangleAmount Amount of triangles to have in the row
 * @param {Number} props.triangleScale Scale factor to apply to all triangles in the row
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
 * @param {Boolean} props.flipped Whether or not to flip the triangles in the row upside down
 * @param {Number} props.yOffsetSpaces How much to offset the row by on the graphic segment
 * @returns {JSX.Component}
 */
const BottomRightRow = (props) => (
   <TriangleRow {...props} orientation = 'right'/>
)

const EndingView = () => {
   var centeredRows = [];
   var leftRows = [];
   var rightRows = [];

   for (let count = 0; count < 40; count++){
      if (count < 20){
         const bottomRowProps = {
            triangleAmount: 20 - count,
            triangleScale: (1 / 20) * (20 - count),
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
            flipped = {count % 2 == 1} 
            yOffsetSpaces={Math.floor(count / 2)}
            key = {count}
         />
      )
   }


   return (
      <>
         <div id = 'centerTriangleStructure'>
            {...centeredRows}
         </div>
         <div id = 'leftTriangleStructure'>
            {...leftRows}
         </div>
         <div id = 'rightTriangleStructure'>
            {...rightRows}
         </div>
      </>
   )
}

export default EndingView;
