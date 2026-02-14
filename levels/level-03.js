class Player {
  /**
   * Plays a warrior turn.
   *
   * @param {Warrior} warrior The warrior.
   */
  playTurn(warrior) {
    // Cool code goes here

    let maxHealth = warrior.maxHealth();
    let currentHealth = warrior.health();

    // Warrior HP
    warrior.think("My health:", currentHealth, " / ", maxHealth);


    if (warrior.feel().isEmpty() && currentHealth != maxHealth){
        warrior.rest();
    }
    //Attack Loop
    else if(warrior.feel().isEmpty()){
      // Take stock of area and health
      warrior.walk('forward');

    // Acitons if health is acceptable
    } else warrior.attack();

  }
}


//Summary
// Discovered first real constraint, more monsters than I could deal with in one run without resting.
// First pass: I tried checking health and walking backwards from monsters when dropping below 50% health
// That resulted in walking backwards until I was at the start again, and never hitting the if statement that resulted in healing. 
// Second pass: Realizing the monsters dont walk towars the warrior. Wrote an if statement that checked to see:
// If current health was below max health && if no monster was present -> Heal to full health before proceeding. 

