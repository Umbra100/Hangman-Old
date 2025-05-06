package finalproject.controller;

public class Controller {
   private UserController userController;
   private WebController webapp;

   public Controller(){
      this.userController = new UserController();

      this.webapp = new WebController(this);
   }

   public void start(){

   }

   public UserController getUserController(){
      return userController;
   }
}
