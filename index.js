questions = [
    {
        question:"How many continents are there?",
        options: ["five", "three", "seven", "ten"],
        answer: "seven"
    },

    {
        question: "Which planet is closest to the sun?",
        options: ["Earth", "Mercury", "Venus", "Pluto"],
        answer: "Mercury"
    },

    {
        question: "Which US state is the largest in size?",
        options: ["Texas", "Alaska", "Washington DC", "California"],
        answer: "Alaska"
    },

    {
        question: "Where does Spongebob Squarepants live?",
        options: ["Nigeria", "Bikini Bottom", "Oceania", "Westeros"],
        answer: "Bikini Bottom"
    },

    {
        question: "What fruits has its seeds on the outside?",
        options: ["Apple", "Watermelon", "Strawberry", "Orange"],
        answer: "Strawberry"
    },

    {
        question: "How many legs does a spider have?",
        options: ["eight", "ten", "six", "four"],
        answer: "eight"
    },

    {
        question:"What is the longest river in the world?",
        options: ["The Nile", "River Niger", "Pacific", "Atlantic"],
        answer: "The Nile"
    },

    {
        question: "How many sides does a triangle have?",
        options: ["five", "four", "three", "two"],
        answer: "three"
    },

    {
        question: "What is the most widely watched sport in the world?",
        options: ["basketball", "hockey", "tennis", "football"],
        answer: "football"
    }, 

    {
        question: "What is the fastest land animal?",
        options: ["hare", "lion", "deer", "cheetah"],
        answer: "cheetah"
    }
]

$("#question").text(questions[0].question);

var buttons = $(".option-btn");

for (var i = 0; i < buttons.length; i++){
    buttons.eq(i).text(questions[0].options[i]);
}


//const buttons = document.querySelectorAll('.option-btn');

$("option-btn").click(function(){
    var chosenAnswer = $(this).text();
    console.log(chosenAnswer);
});