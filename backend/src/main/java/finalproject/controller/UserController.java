package finalproject.controller;

import java.util.ArrayList;
import java.util.UUID;

import finalproject.model.User;

public class UserController {
   private ArrayList<User> users;

   public UserController(){
      this.users = new ArrayList<User>();
   }

   /**
    * Creates a new user with a random UUID
    * @param username The username to associate the ID with
    * @return The new User instance that was created
    */
   public User createUser(String username){
      UUID userID = UUID.randomUUID();
      User user = new User(username, userID);

      addUser(user);
      return user;
   }

   /**
    * Adds a user to the user directory in the controller
    * @param user The user to add
    */
   public void addUser(User user){
      users.add(user);
   }

   /**
    * Removes user from the user directory in the controller
    * @param user Which user to remove
    */
   public void removeUser(User user){
      for (int index = 0; index < users.size(); index++){
         User currentUser = users.get(index);
         if (currentUser.getUsername().equals(user.getUsername())){
            if (currentUser.getUserID().toString().equals(user.getUserID().toString())){
               users.remove(index);
            }
         }
      }
   }

   /**
    * Gets the user data from the user directory based on their username
    * @param username The username to search for
    * @return The user data
    */
   public User getUser(String username){
      for (User user : users){
         if (user.getUsername().equals(username)) return user;
      }
      return null;
   }

   /**
    * Gets the user data from the user directory based on their userID
    * @param userID The userID to search for
    * @return The user data
    */
   public User getUser(UUID userID){
      for (User user : users){
         if (user.getUserID().toString().equals(userID.toString())) return user;
      }
      return null;
   }
}
