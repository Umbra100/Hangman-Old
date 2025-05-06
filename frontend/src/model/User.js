class User {
   /**
    * An object wrapper for all users in the hangman game
    * @param {String} username The username of the client
    * @param {String} userID The user ID that is assigned to the client
    */
   constructor(username, userID){
      /**@type {String} The username of the client*/
      this.username = username;
      /**@type {String} The user ID that is assigned to the client*/
      this.userID = userID;
   }

   setUsername = (username) => {
      this.username = username;
   }
   getUsername = () => this.username;

   setUserID = (userID) => {
      this.userID = userID;
   }
   getUserID = () => this.userID;
}

export default User;
