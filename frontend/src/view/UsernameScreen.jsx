import * as styles from '../styling/screens/UsernameScreen.module.css'

const backgroundShapeColors = {
   darkTriangle: 'rgb(100, 138, 253)',
   lightTriangle: 'rgb(135, 165, 255)',
   whiteTriangle: 'rgb(255, 255, 255)'
}

const UsernameScreen = ({transitionRight}) => (
   <>
      <svg viewBox = '0 0 500 500' className = {styles.backgroundGraphic} style = {{right: '0'}}>
         <path d = 'M 350 200 L 250 0 L 500 0 L 500 250 L 350 200 Z' fill = {backgroundShapeColors.lightTriangle}/>
         <path d = 'M 500 400 L 375 0 L 500 0 Z' fill = {backgroundShapeColors.darkTriangle}/>
         <path d = 'M 40 0 L 500 250 L 446 233 L 375 0 Z' fill = {backgroundShapeColors.whiteTriangle}/>
      </svg>
      <div id = {styles.mainContainer}>
         <label for = {styles.usernameInput} id = {styles.usernameLabel}>What's Your Username?</label><br/>
         <textarea id = {styles.usernameInput} rows = {1}/><br/><br/>
         <button id = {styles.playButton} onClick = {() => transitionRight('TitleScreen')}>Play</button>
      </div>
   </>
)

export default UsernameScreen;
