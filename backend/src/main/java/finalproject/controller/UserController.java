package finalproject.controller;

import java.util.ArrayList;
import java.util.UUID;

import finalproject.model.User;

public class UserController {
   private ArrayList<User> users;
   private ArrayList<UUID> browserIDs;

   public UserController(){
      this.users = new ArrayList<User>();
      this.browserIDs = new ArrayList<UUID>();
   }

   /**
    * Creates a new user with a random UUID
    * @param username The username to associate the ID with
    * @param browserID The UUID of the browser that te credentials will be tied to
    * @return The new User instance that was created
    */
   public User createUser(String username, UUID browserID){
      UUID userID = UUID.randomUUID();
      User user = new User(username, userID, browserID);

      if (browserIDs.contains(browserID)){
         int index = browserIDs.indexOf(browserID);
         users.set(index, user);
      } else {
         addUser(user);
      }

      System.out.println(users.toString());
      return user;
   }

   /**
    * Adds a user to the user directory in the controller
    * @param user The user to add
    */
   public void addUser(User user){
      users.add(user);
      browserIDs.add(user.getBrowserID());
   }

   /**
    * Removes user from the user directory in the controller
    * @param user Which user to remove
    */
   public void removeUser(User user){
      for (int index = 0; index < users.size(); index++){
         User currentUser = users.get(index);
         if (currentUser.getBrowserID().toString().equals(user.getBrowserID().toString())){
            users.remove(index);
            browserIDs.remove(index);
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
    * @param id The userID to search for
    * @return The user data
    */
   public User getUser(UUID id, IDType idType){
      for (User user : users){
         if (idType == IDType.BROWSER){
            if (user.getBrowserID().toString().equals(id.toString())) return user;
         } else {
            if (user.getUserID().toString().equals(id.toString())) return user;
         }
      }
      return null;
   }

   public enum IDType {
      BROWSER,
      USER
   }
}
