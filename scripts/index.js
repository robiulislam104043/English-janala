const CreateElement2 = (arr) => {
  const htmlElements2 = arr.map((el) => `<span class="btn"> ${el}</span>`);
  return htmlElements2.join(" ");
};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US"; // English
  window.speechSynthesis.speak(utterance);
}
const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

const loadLesson = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all") // Promisc
    .then((res) => res.json()) // promise of json data
    .then((json) => displayLesson(json.data));
};

const removeActiveClass = () => {
  const lessonBtn = document.querySelectorAll(".lesson-btn");
  // console.log(lessonBtn);
  lessonBtn.forEach((btn) => {
    btn.classList.remove("active");
  });
};

const loadLevelWord = (id) => {
  manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActiveClass();
      const clickBtn = document.getElementById(`btn-lesson-${id}`);
      clickBtn.classList.add("active");

      displayLevelWord(data.data);
    });
};

const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displaywordDetail(details.data);
};

const displaywordDetail = (word) => {
  console.log(word);
  const detailContainer = document.getElementById("details_container");
  detailContainer.innerHTML = `
  <div class="">
            <h2 class="text-2xl font-bold">
               ${word.word} (<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation})
            </h2>
          </div>
          <div class="">
            <h2 class="font-bold">Meaning</h2>
            <p>${word.meaning}</p>
          </div>
          <div class="">
            <h2 class="font-bold">Example</h2>
            <p>${word.sentence}</p>
          </div>
          <div class="">
            <h2 class="font-bold">synonim</h2>
            ${CreateElement2(word.synonyms)}
          </div>
  `;
  document.getElementById("word_model").showModal();
};

const displayLevelWord = (words) => {
  const WordContainer = document.getElementById("word-container");
  WordContainer.innerHTML = " ";

  if (words.length == 0) {
    WordContainer.innerHTML = `
    <div class="col-span-full space-y-6 text-center py-10 font-bangla"> 
      <img class="mx-auto" src="./assets/alert-error.png" alt="">
      <p class="text-xl font-mediam text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
    </div>`;
    manageSpinner(false);
    return;
  }

  words.forEach((word) => {
    const card = document.createElement("div");
    card.innerHTML = `
      <div
        class="bg-white rounded-xl shadow-sm text-center py-20 px-5 space-y-4"
      >
        <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
        <p class="font-semibold">Meaning / Pronunciation</p>
        <div class="bangla-font font-semibold text-2xl">${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "উচ্চারণ পাওয়া যায়নি"}</div>
        <div class="flex justify-between items-center">
          <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF50]">
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF50]">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>
    `;
    WordContainer.append(card);
  });
  manageSpinner(false);
};

const displayLesson = (lessons) => {
  //   1. get the container
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  // 2. get into every lessons
  for (let lesson of lessons) {
    // 3. create Element
    // id: 101;
    // lessonName: "Basic Vocabulary";
    // level_no: 1;
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
         <button id="btn-lesson-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"
                  ><i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button
                >
    `;
    // 4. Append into content
    levelContainer.append(btnDiv);
  }
};

loadLesson();

document.getElementById("btn-search").addEventListener("click", () => {
  removeActiveClass();
  const searchvalue = document
    .getElementById("input-search")
    .value.trim()
    .toLowerCase();

  console.log(searchvalue);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      console.log(allWords);
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(searchvalue),
      );
      displayLevelWord(filterWords);
    });
});
