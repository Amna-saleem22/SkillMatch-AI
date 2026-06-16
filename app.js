// Simple Job Match Predictor (Probability-Based AI)

// Job categories with required skills
const developerSkills = [
    "javascript",
    "java",
    "python",
    "coding",
    "database",
    "html",
    "css"
];

const designerSkills = [
    "photoshop",
    "figma",
    "ui",
    "ux",
    "illustration",
    "creativity",
    "wireframe"
];

// User input (comma-separated skills)
let userInput = prompt("Enter your skills separated by commas:");

// Convert input into array and make lowercase
let userSkills = userInput.toLowerCase().split(",").map(skill => skill.trim());

// Count matching skills
let developerMatch = 0;
let designerMatch = 0;

// Compare user skills with developer skills
for (let i = 0; i < userSkills.length; i++) {
    for (let j = 0; j < developerSkills.length; j++) {
        if (userSkills[i] === developerSkills[j]) {
            developerMatch++;
        }
    }
}

// Compare user skills with designer skills
for (let i = 0; i < userSkills.length; i++) {
    for (let j = 0; j < designerSkills.length; j++) {
        if (userSkills[i] === designerSkills[j]) {
            designerMatch++;
        }
    }
}

// Calculate probabilities
let developerProbability = (developerMatch / developerSkills.length) * 100;
let designerProbability = (designerMatch / designerSkills.length) * 100;

// Determine best fit
let bestFit;

if (Math.abs(developerProbability - designerProbability) <= 5) {
    bestFit = "enter job relative keywords";
} 
else if (developerProbability > designerProbability) {
    bestFit = "Developer";
} 
else {
    bestFit = "Designer";
}

// Display results
console.log("Developer Probability: " + developerProbability.toFixed(2) + "%");
console.log("Designer Probability: " + designerProbability.toFixed(2) + "%");
console.log("Best Fit Job Role: " + bestFit);