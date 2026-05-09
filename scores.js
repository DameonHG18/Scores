"use strict";

const getElement = selector => document.querySelector(selector);

let scores = [];

const displayScores = scores => {   
    // filter scores
    const filterValue = parseInt(getElement("#filter").value);

    let filteredScores = scores.filter(student => student[2] >= filterValue);

    // sort filtered scores
    const sortValue = getElement("#sort").value;

    filteredScores.sort((a, b) => {
        if (sortValue === "fname") {
            return a[0].localeCompare(b[0]);
        } else if (sortValue === "lname") {
            return a[1].localeCompare(b[1]);
        } else {
            return b[2] - a[2];
        }
    });

    // get total of filtered scores and build display string
    let total = 0;
    let displayString = "";

    filteredScores.forEach(student => {
        const [firstName, lastName, score] = student;

        total += score;
        displayString += `${lastName}, ${firstName}: ${score}\n`;
    });

    // calculate the average 
    const average = filteredScores.length === 0 
        ? 0 
        : total / filteredScores.length;

    // display 
    getElement("#score_list").value = displayString;
    getElement("#avg").textContent = average.toFixed(1);
};

document.addEventListener("DOMContentLoaded", () => {
    
    getElement("#add_score").addEventListener("click", () => {   
        const firstName = getElement("#first_name").value.trim();
        const lastName = getElement("#last_name").value.trim();
        const score = parseInt(getElement("#score").value);

        if (firstName === "" || lastName === "" || isNaN(score) || score < 0 || score > 100) {
            alert("Please enter a first name, last name, and a score from 0 to 100.");
            getElement("#first_name").focus();
            return;
        }

        scores.push([firstName, lastName, score]);

        displayScores(scores);

        getElement("#first_name").value = "";
        getElement("#last_name").value = "";
        getElement("#score").value = "";
        getElement("#first_name").focus();
    });
    
    getElement("#clear_scores").addEventListener("click", () => {
        scores = [];
        displayScores(scores);
        getElement("#first_name").focus();
    });

    getElement("#sort").addEventListener("change", () => {
        displayScores(scores);
    });
    
    getElement("#filter").addEventListener("change", () => {
        displayScores(scores);
    });

    // set focus on first text box on load
    getElement("#first_name").focus();
});