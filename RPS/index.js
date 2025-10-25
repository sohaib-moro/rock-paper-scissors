

const choices = ["rock","paper","scissors"];
const playerdisplay = document.getElementById('playerdisplay');
const pcdisplay = document.getElementById('pcdisplay');
const resultsdisplay = document.getElementById('resultsdisplay');
const playerscoredisplay = document.getElementById('playerscoredisplay');
const pcscoredisplay = document.getElementById('pcscoredisplay');

let pcscore = 0 ;
let playerscore = 0 ;



function play(playerchoice){

    const pcchoice = choices [Math.floor(Math.random()*3)];
    let result = "" ; 

    if(playerchoice===pcchoice) {
        result = 'Its A Tie !!'
    }
    else{
        switch(playerchoice){
            case"rock" :
                result = (pcchoice === "scissors") ? "You Win !" : "You lose !" ;
                break ;
        
            case"scissors" :
                result = (pcchoice === "paper") ? "You Win !" : "You lose !" ;
                break ;

        
            case"paper" :
                result = (pcchoice === "rock") ? "You Win !" : "You lose !" ;
                break ;

        }
    }
    playerdisplay.textContent = ` Player : ${playerchoice} ` ;
    pcdisplay.textContent = ` Pc : ${pcchoice} ` ;

    resultsdisplay.textContent = `${result} ` ;

    resultsdisplay.classList.remove("wincolor", "losecolor");

    switch(result){
        case "You Win !" : 
              resultsdisplay.classList.add("wincolor") ;
              playerscore++ ; 
              playerscoredisplay.textContent = playerscore ;
              break;
         case "You lose !" : 
              resultsdisplay.classList.add("losecolor") ;
              pcscore++ ; 
              pcscoredisplay.textContent = pcscore ;
              break;

    }

    
}