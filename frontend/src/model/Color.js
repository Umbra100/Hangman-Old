class Color {
   #red
   #green
   #blue

   /**
    * A color object useful for choosing color value through numbers
    * @param {number} red The red value of the RGB color
    * @param {number} green The green value of the RGB color
    * @param {number} blue The blue value of the RGB color
    */
   constructor(red, green, blue){
      this.#red = red;
      this.#blue = blue;
      this.#green = green;
   }

   getRed = () => this.#red;
   getGreen = () => this.#green;
   getBlue = () => this.#blue;

   setRed = (red) => {this.#red = red;}
   setGreen = (green) => {this.#green = green;}
   setRed = (blue) => {this.#blue = blue;}

   createStyleString = () => {
      return `rgb(${this.#red}, ${this.#green}, ${this.#blue})`;
   }
}

export default Color;
