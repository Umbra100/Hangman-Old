import { Component } from "react";
import styles from '../../styling/screens/TitleScreen.module.css'
import Color from "../../model/Color";

class DualMenu extends Component {
   constructor(props){
      super();
   }
   render(){
      return (
         <div id = {styles.dualMenuContainer}>
            <button className = {styles.dualMenuButton} id = {styles.hostButton}>Host</button><br/>
            <button className = {styles.dualMenuButton} id = {styles.joinButton}>Join</button>
         </div>
      )
   }
}

export default DualMenu;
