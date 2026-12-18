// MY PART - search.js
// My job: Search + Tabs + Programme + Sort

// 1. Which tab are we on? At first, we are on All
let currentTab = "All";

// 2. This is my main function.
// It takes ALL students, and gives back ONLY the ones that match.
function getFilteredStudents(allStudents) {

  // Get what the user typed in the search box
  let searchWord = document.getElementById("searchInput").value.toLowerCase();

  // Get which programme the user chose
  let chosenProgramme = document.getElementById("programmeFilter").value;

  // Get how the user wants to sort
  let chosenSort = document.getElementById("sortSelect").value;

  // Empty box to keep the students that pass our test
  let result = [];

  // Go through students one by one
  for (let i = 0; i < allStudents.length; i++) {
    let s = allStudents[i];

    // TEST 1 - SEARCH: Does the name or index contain the word?
    // Example: If you type "pri", Prince will pass, Ama will fail
    let matchSearch = s.name.toLowerCase().includes(searchWord) || s.index.toLowerCase().includes(searchWord);
    if (matchSearch == false) {
      continue; // Skip this student, go to next one
    }

    // TEST 2 - TAB: If tab is "Active", only Active students pass
    if (currentTab != "All" && s.standing != currentTab) {
      continue;
    }

    // TEST 3 - PROGRAMME: If programme is "IT", only IT students pass
    if (chosenProgramme != "All" && s.programme != chosenProgramme) {
      continue;
    }

    // If student passed all 3 tests, keep him/her
    result.push(s);
  }

  // TEST 4 - SORT: Arrange the students that passed
  if (chosenSort == "GPA") {
    // Biggest GPA first: 3.9, 3.6, 1.8
    result.sort(function(a, b) { return b.gpa - a.gpa; });
  }

  if (chosenSort == "Name") {
    // A to Z: Ama, Kwame, Prince
    result.sort(function(a, b) {
      if (a.name < b.name) return -1;
      if (a.name > b.name) return 1;
      return 0;
    });
  }

  // Give back the final list
  return result;
}

// 3. This runs when you click a tab button, like "Active"
function setTab(tabName) {
  currentTab = tabName; // Change the tab
  showStudents(); // Tell main.js to show the new list
}