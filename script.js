const searchInput = document.getElementById("courseSearch");
const searchButton = document.getElementById("searchButton");
const searchMessage = document.getElementById("searchMessage");

const courses = document.querySelectorAll(".course-card");

function searchCourses() {


    const searchValue = searchInput.value.toLowerCase().trim();

    let foundCourses = 0;

    courses.forEach(function(course) {

        const courseName = course.querySelector("h3").textContent.toLowerCase();

        const courseDescription = course.querySelector("p").textContent.toLowerCase();


        if (
            courseName.includes(searchValue) ||
            courseDescription.includes(searchValue)
        ) {

            course.style.display = "block";

            foundCourses++;

        } else {

            course.style.display = "none";

        }

    });

    if (foundCourses > 0) {

        searchMessage.textContent = foundCourses + " course(s) found.";

    } else {

        searchMessage.textContent = "No courses found. Try another search.";

    }

}


searchButton.addEventListener("click", searchCourses);


searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchCourses();

    }

});
