const form = document.getElementById('check-results-form');
const name = document.getElementById('name');
const mark = document.getElementById('mark');
const resultsList = document.getElementById('results-list');
const result = document.getElementById('result');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Get student values
    const studentName = name.value.trim();
    const studentMark = parseInt(mark.value);
    
    // Determine name field
    if (studentName === '') {
        result.textContent = 'Please enter the student\'s name.';
        result.style.color = 'red';
        return;
    }

    // Determine mark field
    if (isNaN(studentMark) || studentMark < 0 || studentMark > 100) {
        result.textContent = 'Please enter a valid mark between 0 and 100.';
        result.style.color = 'red';
        return;
    }

    let resultStatus = '';
    let resultGrade = '';

    // Determine result status and grade
    if (studentMark >= 80 && studentMark <= 100) {
        resultStatus = 'Pass';
        resultGrade = 'Distinction';
    } else if (studentMark >= 65) {
        resultStatus = 'Pass';
        resultGrade = 'Merit';
    } else if (studentMark >= 50) {
        resultStatus = 'Pass';
        resultGrade = 'Pass';
    } else {
        resultStatus = 'Fail';
        resultGrade = 'Fail';
    }

    // Display results on page
    result.textContent = `${studentName} has ${resultStatus}ed with a grade of ${resultGrade}.`;
    result.style.color = 'green';

    // Add the student to the list of results
    const listItem = document.createElement('li');
    listItem.textContent = `${studentName}: ${resultStatus} (${resultGrade})`;
    resultsList.appendChild(listItem);

    // Clear form fields    
    name.value = '';
    mark.value = '';

});

