// ==============================
// Fitness Tracker App - Part 3A
// Variables, Local Storage,
// Add Activity & Dashboard
// ==============================

// Activity Array
let activities = JSON.parse(localStorage.getItem("activities")) || [];

let editIndex = -1;

// Input Fields
const date = document.getElementById("date");
const steps = document.getElementById("steps");
const exercise = document.getElementById("exercise");
const duration = document.getElementById("duration");
const calories = document.getElementById("calories");

// Buttons
const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");

// Dashboard
const totalSteps = document.getElementById("totalSteps");
const totalCalories = document.getElementById("totalCalories");
const totalDuration = document.getElementById("totalDuration");
const totalActivities = document.getElementById("totalActivities");

// Progress Bars
const stepsProgress = document.getElementById("stepsProgress");
const caloriesProgress = document.getElementById("caloriesProgress");
const durationProgress = document.getElementById("durationProgress");

// History Table
const historyTable = document.getElementById("historyTable");

// Save Data
function saveActivities() {
    localStorage.setItem("activities", JSON.stringify(activities));
}

// Dashboard
function updateDashboard() {

    let stepTotal = 0;
    let calorieTotal = 0;
    let durationTotal = 0;

    activities.forEach(activity => {
        stepTotal += Number(activity.steps);
        calorieTotal += Number(activity.calories);
        durationTotal += Number(activity.duration);
    });

    totalSteps.innerHTML = stepTotal;
    totalCalories.innerHTML = calorieTotal;
    totalDuration.innerHTML = durationTotal + " min";
    totalActivities.innerHTML = activities.length;

    updateProgress(stepTotal, calorieTotal, durationTotal);
}

// Add Activity
addBtn.addEventListener("click", function () {

    if (
        date.value === "" ||
        steps.value === "" ||
        exercise.value === "" ||
        duration.value === "" ||
        calories.value === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    activities.push({

        date: date.value,
        steps: Number(steps.value),
        exercise: exercise.value,
        duration: Number(duration.value),
        calories: Number(calories.value)

    });

    saveActivities();

    displayActivities();

    updateDashboard();

    clearForm();

    alert("Activity Added Successfully!");

});

// Clear Form
function clearForm() {

    date.value = "";
    steps.value = "";
    exercise.value = "";
    duration.value = "";
    calories.value = "";

}
// ==============================
// Fitness Tracker App - Part 3B
// Edit, Update, Delete,
// Progress Bars & Display
// ==============================

// Display Activities
function displayActivities() {

    historyTable.innerHTML = "";

    activities.forEach((activity, index) => {

        historyTable.innerHTML += `
        <tr>

            <td>${activity.date}</td>

            <td>${activity.exercise}</td>

            <td>${activity.steps}</td>

            <td>${activity.duration} min</td>

            <td>${activity.calories}</td>

            <td>

                <button class="edit-btn" onclick="editActivity(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteActivity(${index})">
                    Delete
                </button>

            </td>

        </tr>
        `;

    });

}

// Edit Activity
function editActivity(index){

    editIndex = index;

    date.value = activities[index].date;
    steps.value = activities[index].steps;
    exercise.value = activities[index].exercise;
    duration.value = activities[index].duration;
    calories.value = activities[index].calories;

    addBtn.style.display = "none";
    updateBtn.style.display = "block";

}

// Update Activity
updateBtn.addEventListener("click", function(){

    if(editIndex === -1){
        return;
    }

    if(
        date.value === "" ||
        steps.value === "" ||
        exercise.value === "" ||
        duration.value === "" ||
        calories.value === ""
    ){
        alert("Please fill all fields.");
        return;
    }

    activities[editIndex] = {

        date: date.value,
        steps: Number(steps.value),
        exercise: exercise.value,
        duration: Number(duration.value),
        calories: Number(calories.value)

    };

    saveActivities();

    displayActivities();

    updateDashboard();

    clearForm();

    addBtn.style.display = "block";
    updateBtn.style.display = "none";

    editIndex = -1;

    alert("Activity Updated Successfully!");

});

// Delete Activity
function deleteActivity(index){

    let result = confirm("Are you sure you want to delete this activity?");

    if(result){

        activities.splice(index,1);

        saveActivities();

        displayActivities();

        updateDashboard();

        alert("Activity Deleted Successfully!");

    }

}

// Update Progress Bars
function updateProgress(stepTotal, calorieTotal, durationTotal){

    // Daily Goals
    let stepGoal = 10000;
    let calorieGoal = 500;
    let durationGoal = 60;

    let stepPercent = Math.min((stepTotal / stepGoal) * 100, 100);
    let caloriePercent = Math.min((calorieTotal / calorieGoal) * 100, 100);
    let durationPercent = Math.min((durationTotal / durationGoal) * 100, 100);

    stepsProgress.style.width = stepPercent + "%";
    caloriesProgress.style.width = caloriePercent + "%";
    durationProgress.style.width = durationPercent + "%";

}
// ==============================
// Fitness Tracker App - Part 3C
// Chart.js, Initialization
// ==============================

let fitnessChart;

// Create / Update Chart
function loadChart() {

    const labels = [];
    const caloriesData = [];

    activities.forEach(activity => {
        labels.push(activity.date);
        caloriesData.push(activity.calories);
    });

    const ctx = document.getElementById("fitnessChart").getContext("2d");

    // Destroy old chart before creating a new one
    if (fitnessChart) {
        fitnessChart.destroy();
    }

    fitnessChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Calories Burned",
                data: caloriesData,
                backgroundColor: "#667eea",
                borderColor: "#4b5fd3",
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

}

// ==============================
// Refresh Everything
// ==============================

function refreshApp(){

    displayActivities();

    updateDashboard();

    loadChart();

}

// ==============================
// Load Saved Data
// ==============================

window.onload = function(){

    refreshApp();

};

// ==============================
// Update Chart Automatically
// ==============================

// Wrap saveActivities so chart refreshes after every change
const originalSave = saveActivities;

saveActivities = function(){

    originalSave();

    refreshApp();

};