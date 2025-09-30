function desabilitarOpcoes(nomeQuestao){
    let options = document.getElementsByName(nomeQuestao);
    options.forEach(option => { 
        if (!option.checked){
            option.disabled = true;
        }
    })
}

function playSound(){
    const clickSound = document.getElementById('selecionaSom');
    clickSound.play();
}

function submitQuiz(){
    const respostasCorretas = {
        q1: 'C',
        q2: 'C',
        q3: 'C',
        q4: 'B',
        q5: 'D',
        q6: 'C',
        q7: 'B',
        q8: 'C',
        q9: 'D',
        q10: 'A'
    }

    const form = document.getElementById('quiz-form');
    let score = 0;

    for (let key in respostasCorretas){
        const respostaUsuario = form.elements[key].value;
        if (respostaUsuario === respostasCorretas[key]){
            score++;
        }
    }

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas`;

    
    if (score <= 3){
        document.getElementById('perdeuSom').play();
        resultado.innerHTML += "<br>Como trouxas conseguiram entrar no meu quiz?";
    } else if (score <= 5){
        document.getElementById('som3a5').play();
        resultado.innerHTML += "<br>Um mestiço??";
    } else if (score <= 7){
        document.getElementById('som6a7').play();
        resultado.innerHTML += "<br> Você é um dos melhores mestiços que conheci, meus parabéns";
    } else if (score <= 9){
        document.getElementById('som8a9').play();
        resultado.innerHTML += "<br>Uau... Temos um ótimo bruxo(a) por aqui.";
    } else if (score === 10){
        document.getElementById('venceuSom').play();
        resultado.innerHTML += "<br>Sinto sua coruja chegando...";
    }

    document.getElementById('resetButton').disabled = false;
    document.getElementById('submitQuizId').disabled = true;
}

function resetQuiz(){
    const form = document.getElementById('quiz-form');
    form.reset();

    const options = document.querySelectorAll('input[type="radio"]');
    options.forEach(option => {
        option.disabled = false;
    });

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    document.getElementById('submitQuizId').disabled = false;
    document.getElementById('resetButton').disabled = true;
}
