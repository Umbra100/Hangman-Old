package finalproject.controller;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;

public class IOController {
   public static String readFileFromClasspath(String path){
      String result = "";

      try (InputStream stream = IOController.class.getClassLoader().getResourceAsStream(path)){
         BufferedReader fileReader = new BufferedReader(new InputStreamReader(stream));

         String line = "";
         while ((line = fileReader.readLine()) != null){
            result += line;
         }
      } catch (IOException error){
         System.err.println(error.getMessage());
      }

      return result;
   }
}
