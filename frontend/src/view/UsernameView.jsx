import * as styles from '../styling/views/UsernameView.module.css'
import ColorScheme from '../model/ColorScheme';
import { TransitionContext, SenderContext, URLContext } from '../App';
import { AlertContext } from './generic/AlertInterface';
import { useContext, useState, useRef } from 'react';

import { DefineUserAction } from '../model/packets/ExtendedActionPackets';
import { DefineUserResponse } from '../model/packets/ExtendedResponsePackets';
import { ServerControllerContext } from '../App';

/**
 * The screen that shows a Username input for the game.
 * A username is needed in order to organize the multiplayer mode.
 * @param {Object} props 
 * @param {Object} props.transitions The transitions object for the screen to utilize
 * @returns {JSX.Component}
 */
const UsernameView = () => {
   const transitions = useContext(TransitionContext);
   const alertHandler = useContext(AlertContext);
   const clientUser = useContext(SenderContext);
   const serverController = useContext(ServerControllerContext);

   const textInput = useRef('');
   const handleTextArea = (event) => {textInput.current = event.target.value};

   const handleButton = async () => {
      if (textInput.current.trim() == ''){
         alertHandler.alert('Hey!', 'Please enter a username to continue.', 'white');
         return;
      }

      const packet = new DefineUserAction()
         .setUsername(textInput.current)
         .setBrowserID(clientUser.browserID);
      
      /**@type {DefineUserResponse} */
      const userData = await serverController.sendPacket(packet)
         .catch((rej) => {
            console.log(rej);
            alertHandler.error("Could not connect to server.");
         })
      
      //todo - Add define user handling
      // /**@type {DefineUserResponse} */
      // const userData = await sendPOSTRequest(url + '/define-user', packet)
      //    .catch(() => console.log('Unable to define user credentials'));

      if (userData !== undefined){
         clientUser.setUserID(userData.userInfo.userID)
         clientUser.setUsername(userData.userInfo.username);
         transitions.slideRight('TitleView');
      }
   }

   return (
      <>
         <svg viewBox = '0 0 500 500' className = {styles.backgroundGraphic} style = {{right: '0'}}>
            <path d = 'M 350 200 L 250 0 L 500 0 L 500 250 L 350 200 Z' fill = {ColorScheme.triangles.light}/>
            <path d = 'M 500 400 L 375 0 L 500 0 Z' fill = {ColorScheme.triangles.dark}/>
            <path d = 'M 40 0 L 500 250 L 446 233 L 375 0 Z' fill = {ColorScheme.triangles.white}/>
         </svg>
         <div id = {styles.mainContainer}>
            <label id = {styles.usernameLabel}>What's Your Username?</label><br/>
            <textarea 
               id = {styles.usernameInput} 
               autoComplete = 'off' 
               rows = {1} 
               maxLength = {30} 
               defaultValue = {clientUser.username !== null ? clientUser.username : ''}
               onChange = {handleTextArea}/><br/><br/>
            <button id = {styles.playButton} onClick = {handleButton}>Play</button>
         </div>
      </>
   )
}

export default UsernameView;
