
console.log("===== PART 1: DESTRUCTURING DRILLS =====")

// ===================================
// 1. ARRAY DESTRUCTURING
// ===================================

const rgb = [255, 128, 0]

const [red, green, blue] = rgb

console.log("\n1. RGB Colors:")
console.log("Red:", red)
console.log("Green:", green)
console.log("Blue:", blue)


// ===================================
// 2. TOP THREE AND THE OTHERS
// ===================================

const medals = ["gold", "silver", "bronze", "4th", "5th"]

const [first, second, third, ...others] = medals

console.log("\n2. Medals:")
console.log("First:", first)
console.log("Second:", second)
console.log("Third:", third)
console.log("Others:", others)


// ===================================
// 3. OBJECT AND NESTED DESTRUCTURING
// ===================================

const movie = {
  title: "Inkotanyi",
  year: 2023,
  rating: {
    imdb: 8.1
  }
}

const {
  title,
  year: releaseYear,
  rating: { imdb },
  director = "Unknown"
} = movie

console.log("\n3. Movie Information:")
console.log("Title:", title)
console.log("Release Year:", releaseYear)
console.log("IMDB Rating:", imdb)
console.log("Director:", director)


// ===================================
// 4. FUNCTION PARAMETER DESTRUCTURING
// ===================================

function describePlace({
  name,
  district,
  population = "unknown"
}) {
  return `${name} is in ${district}. Population: ${population}.`
}

console.log("\n4. Describe Place:")

console.log(
  describePlace({
    name: "Kigali",
    district: "Gasabo",
    population: "1.7 million"
  })
)


// ===================================
// 5. OBJECT.ENTRIES + DESTRUCTURING
// ===================================

const scores = {
  JavaScript: 90,
  React: 85,
  HTML: 95,
  CSS: 88
}

console.log("\n5. Student Scores:")

for (const [subject, score] of Object.entries(scores)) {
  console.log(`${subject}: ${score}`)
}


// ===================================
// 6. SWAP TWO VARIABLES
// ===================================

let a = 10
let b = 20

;[a, b] = [b, a]

console.log("\n6. Swap Variables:")
console.log("a:", a)
console.log("b:", b)

console.log("\n===== PART 1 COMPLETED =====")


// ===================================
// PART 2: SPREAD & REST DRILLS
// ===================================

console.log("\n===== PART 2: SPREAD & REST DRILLS =====")


// ===================================
// 1. MERGE ARRAYS AND REMOVE DUPLICATES
// ===================================

const fruits = ["Mango", "Banana", "Avocado"]
const moreFruits = ["Orange", "Banana", "Pineapple"]

const allFruits = [...new Set([...fruits, ...moreFruits])]

console.log("\n1. Merged Fruits:")
console.log(allFruits)


// ===================================
// 2. MERGE DEFAULTS AND USER PREFERENCES
// ===================================

const defaults = {
  theme: "light",
  language: "English",
  pageSize: 10
}

const userPrefs = {
  theme: "dark",
  pageSize: 20
}

const settings = {
  ...defaults,
  ...userPrefs
}

console.log("\n2. User Settings:")
console.log(settings)


// ===================================
// 3. REMOVE PASSWORD WITHOUT DELETE
// ===================================

const user = {
  name: "Belise",
  email: "belise@example.com",
  password: "secret123"
}

const { password, ...safeUser } = user

console.log("\n3. Safe User:")
console.log(safeUser)


// ===================================
// 4. IMMUTABLE TASK OPERATIONS
// ===================================

const tasks = [
  { id: 1, text: "Learn JavaScript", done: false },
  { id: 2, text: "Practice React", done: false },
  { id: 3, text: "Build a project", done: true }
]

// Add task
const addTask = (tasks, newTask) => [...tasks, newTask]

// Remove task
const removeTask = (tasks, id) =>
  tasks.filter(task => task.id !== id)

// Toggle task
const toggleTask = (tasks, id) =>
  tasks.map(task =>
    task.id === id
      ? { ...task, done: !task.done }
      : task
  )

// Rename task
const renameTask = (tasks, id, text) =>
  tasks.map(task =>
    task.id === id
      ? { ...task, text }
      : task
  )

console.log("\n4. Task Operations:")

console.log("Original:", tasks)

console.log(
  "Added:",
  addTask(tasks, {
    id: 4,
    text: "Study ES6",
    done: false
  })
)

console.log("Removed:", removeTask(tasks, 1))

console.log("Toggled:", toggleTask(tasks, 2))

console.log(
  "Renamed:",
  renameTask(tasks, 3, "Complete JavaScript project")
)


// ===================================
// 5. AVERAGE USING REST PARAMETERS
// ===================================

function average(...nums) {
  if (nums.length === 0) return 0

  return nums.reduce((total, num) => total + num, 0) / nums.length
}

console.log("\n5. Average:")
console.log(average(80, 90, 70, 100))

console.log("\n===== PART 2 COMPLETED =====")
