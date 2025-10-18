
let score = JSON.parse(localStorage.getItem('score'));

if (score === null) {
    score = {
        wins: 0,
        lose: 0,
        ties: 0,

    };
    updateScoreElement();
}

document.querySelector('.rockbutton').addEventListener('click', () => {
    playgame('👊')
});

document.querySelector('.paperbutton').addEventListener('click', () => {
    playgame('🤚')
});

document.querySelector('.scissorsbutton').addEventListener('click', () => {
    playgame('✌')
});

function playgame(playermove) {
    const computermove = Pickcomputermove();
    var result = '';

    if (playermove === '👊') {

        if (computermove === '👊') {
            result = 'Tie';
        } else if (computermove === '🤚') {
            result = 'You lose';
        } else if (computermove === '✌') {
            result = 'You win';
        }
    } else if (playermove === '🤚') {
        if (computermove === '👊') {
            result = 'You win';
        } else if (computermove === '🤚') {
            result = 'Tie';
        } else if (computermove === '✌') {
            result = 'You lose';
        }
    } else if (playermove === '✌') {
        if (computermove === '👊') {
            result = 'You lose';
        } else if (computermove === '🤚') {
            result = 'You win';
        } else if (computermove === '✌') {
            result = 'Tie';
        }
    }

    if (result === 'You win') {
        score.wins += 1;
    } else if (result === 'You lose') {
        score.lose += 1;

    } else if (result === 'Tie') {
        score.ties += 1;
    }



    localStorage.setItem('score', JSON.stringify(score));

    updateScoreElement();

    document.querySelector(".result").innerHTML = result;

    document.querySelector(".move").innerHTML = `Player: ${playermove} - Computer: ${computermove}`;


}

function updateScoreElement() {
    document.querySelector(".score").innerHTML = `Wins: ${score.wins}, Lose: ${score.lose}, Tie: ${score.ties}`;

}



function Pickcomputermove() {
    var randomNumber = Math.random();

    let computermove = '';

    if (randomNumber >= 0 && randomNumber < 1 / 3) {
        computermove = '👊';

    } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
        computermove = '🤚';
    } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
        computermove = '✌';
    }

    return computermove;
}
function resetScore() {
    score = { wins: 0, lose: 0, ties: 0 };
    localStorage.removeItem('score');

    updateScoreElement();




    clearInterval(interval);
    isautoplay = false;


}

document.body.addEventListener('keydown', (event) => {
    if (event.key === 'r') {
        playgame('👊');
    } else if (event.key === 'p') {
        playgame('🤚');
    } else if (event.key === 's') {
        playgame('✌');

    } else if (event.key === 'Enter') {
        autoplay();
    } else if(event.key==='1'){
        resetScore();
    }

})


let isautoplay = false;
let interval;

function autoplay() {

    if (!isautoplay) {
        interval = setInterval(() => {
            const playermove = Pickcomputermove();

            playgame(playermove);

        }, 1500)
        isautoplay = true;

    } else {
        clearInterval(interval);
        isautoplay = false;
    }

}