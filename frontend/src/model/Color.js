class Color {
   #red
   #green
   #blue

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
