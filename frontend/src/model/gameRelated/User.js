class User {
   /**
    * An object wrapper for all users in the hangman game
    * @param {String} username The username of the client
    * @param {String} userID The user ID that is assigned to the client
    * @param {String} browserID The browser ID that is assigned the the client browser
    */
   constructor(username, userID, browserID){
      /**@type {String} The username of the client*/
      this.username = username;
      /**@type {String} The user ID that is assigned to the client*/
      this.userID = userID;
      /**@type {String} The browser ID that is assigned to the client browser*/
      this.browserID = browserID;
   }

   setUsername = (username) => {
      this.username = username;
   }
   getUsername = () => this.username;

   setUserID = (userID) => {
      this.userID = userID;
   }
   getUserID = () => this.userID;

   setBrowserID = (browserID) => {
      this.browserID = browserID;
   }
   getBrowserID = () => this.browserID;
}

export default User;
