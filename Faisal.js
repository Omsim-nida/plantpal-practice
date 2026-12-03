
console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Peace Lily", moisture: 25 },
  { name: "Spider Plant", moisture: 40 },
  { name: "Aloe Vera", moisture: 30 },
  { name: "Sampaguita", moisture: 50 },
];

// Plants below 30 need water.
// Exactly 30 does not need water because the condition is less than 30
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
