<script src="code.js">
    //single line comment
    /*multiline comment*/ 
    // this function will allow us to play our game
    //function to add and audio element to the page with buttons to play and paues
    function addSound(){
      // shortcut to play button
      let btnPlay = document.getElementById(btnPlay);
      // shortcut to pause button
      let btnPause = document.getElementById(btnPause);
      // creat an audio elemant 
      let audiospace = docume.getElement("audio");
      // give audio element an id
      audiospace.setAttribute("id", "audio")

      // add the control attribut so we can see the audio elemant
      audiospace.setAttribute("controls");

      // set up the source for the audio file
      audiospace.setAttribute(src =  "C:\Users\tkerr\OneDrive\Documents\CSC102\Sound.html");
      document.body.appendChild(audiospace);
    
      // unhide button
      btnPlay.hidden= false;

      //unhide pause button
      btnPause.hidden= false;

      // function to start the ausio element
      let audio = document.getElementById("audio 
    }
       function PlayDiceGame(){
        // you can display helpful messages to the console to track whats going on in the program   
        consol.console.log("PlayDiceGame function called");

        // set up 2 variables to hold the 2 dice rolls that my game needs to do
        let die1 = rolldie();
        let die2 = rolldie();

        console.log("die1=" + die1);
        console.log("die2=" + die2);

        let sum = die1 + die2;

        console.log("sum=" + sum)

        //create a variable that holds a shortcut/nickname for the first die roll
        let divdie1 = document.getElementById("divdie1");
        //create a variable that holds a shortcut/nickname for the second die roll
        let divdie2 = document.getElementById("divdie2");
        //create a variable that holds a shortcut/nickname for the sum of the die roll
        let divSum = document.getElementById("divSum");
        //create a variable that holds a shortcut/nickname for the results of the die roll
        let divResult = document.getElementById("divResult");
        
        // change the text in the HTML elements
        divdie1.textContent = "die 1: " + die1;
        // or you can use divdie1.innerHTML = die1;

           // change the text in the HTML elements
        divdie1.textContent = "die 2: " + die2;
         
        // change the text in the HTML elements
        divSum.textContent = "Sum is:" + sum;

         // if the sume in our game is 7 or 12 you lose 
         // make sure to use == in your if statement - that is for equality
         // if you only use = that will change the varable on the left hand side to the vale on the right hand side
        // || means or - we are checking for a sume of 7 or 12
         if (sum == 7 || sum == 12){
          // display message user lost
          console.log("you lost :(");
          // change result to lost
          divResult.textContent = "you lost :(";
        }
        // next statement will check to see if we have won
        // check to see if both numbers are the same
        // checck to see if both numbers are even
        // die % 2 == 0 <== checks if the die when divided by 2, is there a remainder? - if there is a remainder, the numer is odd; if not its even
       else if (die1 == die2 && die1 % 2 == 0)
            // display message that user lost
       console.log("you won :)");

         // change result to won
          divResult.textContent = "you won :)";
       }
      // in any other scenario, the user has tied (not won and not lost)
       else{
        console.log("You pushed (you tied)");

         // change result to pushed
          divResult.textContent = You pushed (you tied)";
       }       
       // function to simulate of a 12 sided die
       function rolldie(){
       // multiply random number between 0 and 1 by 12 so i get a random dice roll
        let randomnumber = Math.random() * 12;
        
        // round the number up to the next whole number
        randomnumber = Math.ceil(randomnumber)
    
        // return the random number that was generated
        return randomnumber;

     
    }
    </script
    /*multiline comment*/ 
    // this function will allow us to play our game
       function PlayDiceGame(){
        // you can display helpful messages to the console to track whats going on in the program   
        consol.console.log("PlayDiceGame function called");

        // set up 2 variables to hold the 2 dice rolls that my game needs to do
        let die1 = rolldie();
        let die2 = rolldie();

        console.log("die1=" + die1);
        console.log("die2=" + die2);

        let sum = die1 + die2;

        console.log("sum=" + sum)

        //create a variable that holds a shortcut/nickname for the first die roll
        let divdie1 = document.getElementById("divdie1");
        //create a variable that holds a shortcut/nickname for the second die roll
        let divdie2 = document.getElementById("divdie2");
        //create a variable that holds a shortcut/nickname for the sum of the die roll
        let divSum = document.getElementById("divSum");
        //create a variable that holds a shortcut/nickname for the results of the die roll
        let divResult = document.getElementById("divResult");
        
        // change the text in the HTML elements
        divdie1.textContent = "die 1: " + die1;
        // or you can use divdie1.innerHTML = die1;

           // change the text in the HTML elements
        divdie1.textContent = "die 2: " + die2;
         
        // change the text in the HTML elements
        divSum.textContent = "Sum is:" + sum;

         // if the sume in our game is 7 or 12 you lose 
         // make sure to use == in your if statement - that is for equality
         // if you only use = that will change the varable on the left hand side to the vale on the right hand side
        // || means or - we are checking for a sume of 7 or 12
         if (sum == 7 || sum == 12){
          // display message user lost
          console.log("you lost :(");
          // change result to lost
          divResult.textContent = "you lost :(";
        }
        // next statement will check to see if we have won
        // check to see if both numbers are the same
        // checck to see if both numbers are even
        // die % 2 == 0 <== checks if the die when divided by 2, is there a remainder? - if there is a remainder, the numer is odd; if not its even
       else if (die1 == die2 && die1 % 2 == 0)
            // display message that user lost
       console.log("you won :)");

         // change result to won
          divResult.textContent = "you won :)";
       }
      // in any other scenario, the user has tied (not won and not lost)
       else{
        console.log("You pushed (you tied)");

         // change result to pushed
          divResult.textContent = You pushed (you tied)";
       }       
       // function to simulate of a 12 sided die
       function rolldie(){
       // multiply random number between 0 and 1 by 12 so i get a random dice roll
        let randomnumber = Math.random() * 12;
        
        // round the number up to the next whole number
        randomnumber = Math.ceil(randomnumber)
    
        // return the random number that was generated
        return randomnumber;
    }
    </script>
</body>
</html>
