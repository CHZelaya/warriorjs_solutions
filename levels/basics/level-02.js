class Player {
  /**
   * Plays a warrior turn.
   *
   * @param {Warrior} warrior The warrior.
   */
  playTurn(warrior) {
    // Cool code goes here
 
    if(warrior.feel().isEmpty()){
      warrior.walk()
      warrior.think("I feel around, but feel nothing but the wall")
    } else warrior.attack();
    

  }
}

//Summary
//* Discovered my first constraint: Only one action per turn.
//* My first attempt had two actions in one turn. 
//* Fix: If statement that contains one action per turn.