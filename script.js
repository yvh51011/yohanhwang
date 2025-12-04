const wordList = [
    { word: 'Apple', meaning: '사과' },
    { word: 'Banana', meaning: '바나나' },
    { word: 'Orange', meaning: '오렌지' },
    { word: 'Dog', meaning: '개' },
    { word: 'Cat', meaning: '고양이' }
];

let current = 0;
let flipped = false;

const wordEl = document.getElementById('word');
const meaningEl = document.getElementById('meaning');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const flipBtn = document.getElementById('flipBtn');

function renderCard(idx) {
    wordEl.textContent = wordList[idx].word;
    meaningEl.textContent = wordList[idx].meaning;
    if (flipped) {
        meaningEl.style.display = 'block';
    } else {
        meaningEl.style.display = 'none';
    }
}

prevBtn.onclick = function () {
    if (current > 0) {
        current--;
        flipped = false;
        renderCard(current);
    }
};
nextBtn.onclick = function () {
    if (current < wordList.length - 1) {
        current++;
        flipped = false;
        renderCard(current);
    }
};
flipBtn.onclick = function () {
    flipped = !flipped;
    renderCard(current);
};

renderCard(current);
