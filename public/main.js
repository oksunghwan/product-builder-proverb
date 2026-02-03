
const proverbs = [
    {
        image: "https://user-images.githubusercontent.com/126799442/285519393-24693a74-9040-4560-8430-8910d9313b27.png",
        answer: "그림의 떡"
    },
    {
        image: "https://user-images.githubusercontent.com/126799442/285519396-f9faa27c-9b57-4638-a14a-a4a631e592df.png",
        answer: "꿩 대신 닭"
    },
    {
        image: "https://user-images.githubusercontent.com/126799442/285519398-7f2fa6c7-5339-40b5-93b3-3112a433d7b9.png",
        answer: "누워서 떡 먹기"
    }
];

const imageContainer = document.getElementById("image-container");
const answerInput = document.getElementById("answer-input");
const submitButton = document.getElementById("submit-button");
const result = document.getElementById("result");

let currentProverbIndex = 0;

function displayProverb() {
    const proverb = proverbs[currentProverbIndex];
    imageContainer.innerHTML = `<img src="${proverb.image}" alt="그림 속담" onerror="this.parentElement.innerHTML = '<h3>이미지를 불러오는 데 실패했습니다.</h3><p>이미지 URL이 정확한지 확인해 주세요.</p>';">`;
}

function checkAnswer() {
    const userAnswer = answerInput.value;
    const correctAnswer = proverbs[currentProverbIndex].answer;

    if (userAnswer === correctAnswer) {
        result.textContent = "정답입니다!";
    } else {
        result.textContent = `오답입니다. 정답은 \'${correctAnswer}\'입니다.`;
    }

    currentProverbIndex++;
    answerInput.value = "";

    if (currentProverbIndex < proverbs.length) {
        setTimeout(() => {
            displayProverb();
            result.textContent = "";
        }, 2000);
    } else {
        imageContainer.innerHTML = "<h2>퀴즈 끝!</h2>";
        result.textContent = "";
        submitButton.disabled = true;
        answerInput.disabled = true;
    }
}

submitButton.addEventListener("click", checkAnswer);

displayProverb();
