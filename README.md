# rock-paper-scissors

This is my first javaScript project in the Odin Project curriculum as part of Javascript module in the foundations course.

The challenge was to use my knowledge on functions and conditionals to build
a realistic rock-paper-scissors game.

The program contains 4 functions, one to randomly select the computer's choice (getComputerChoice()), one to prompt for the user's choice (getHumanChoice), and a nested function that holds the function logic for playing the game(playRound()), inside the function that initiates the game (playGame()).

The game consists of 5 rounds. It is played and displayed on the console of your web broweser, with a prompt pop-up on the screen to get the users choice. 

I attempted to add some logic for user validation. When a user types in invalid option. The humanChoice() function returns "Invalid choice. The game still plays on without stopping and takes up one round. If the user chooses a valid choice on the next round. The score updates until the 5 rounds finish. This means a round is wasted on an invalid choice. 

In future, I plan to add logic which stops the game completely and asks the user to refresh the page if the very first round is an invalid choice. If the user's choice is invalid during the game after the first round, the user is re-prompted to choose again in the same round, thus, no round is wasted. We get a full game of five rounds of valid choices. But this is for the future...