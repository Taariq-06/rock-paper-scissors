# rock-paper-scissors

**[Live demo](https://taariq-06.github.io/rock-paper-scissors/)**

After creating a rock-paper-scissors game only displayed in the console. I attempted to create a fully interactive game that takes place in the DOM!

This comes after learning the "DOM Manipulation and Events" module in the foundations course of the Odin Project curriculum.

The game contains an interactive ui where a user clicks on a choice to begin the game. The computer randomly makes its choice, and after a 3-second timer is displayed on the screen, both choices are revealed. A sub-heading announcing the result and instructing the user to click again for the next round. This continues for 5 rounds in total. In the end. The choices selection are removed from the dom, and a title appears announcing the game is over, with a subtitle below declaring the overall winner.

This project taught me how to be creative. I ran into some problems with getting the game to continue after the timer. This is because the timer was built using async code (setInterval). I also learnt how to effectively create and remove elements to and from the DOM.

This application is not responsive, it is only fully functional on desktop and laptop devices. Also, the code is quite long, it is written in one script.js file. In future, I would like to separate each function and import them into a single js file to make the project neater. When I become more proficient in animation, transitions, and sound. I would also like to improve the game using these tools. For now, the game functions the way it should.

