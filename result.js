// Calculate average marks and pass/fail status
export function calculateAverage(students) {
    if (students.length === 0) {
        return 0;
    }
    let total = 0;
    for (let i = 0; i < students.length; i++) {
        total = total + students[i].marks;
    }
    return total / students.length;
}

export function getStatus(average) {
    if (average >= 50) {
        return "PASS";
    }
    return "FAIL";
}

export function calculateResult(students) {
    if (students.length === 0) {
        return { average: 0, status: "-" };
    }
    let average = calculateAverage(students);
    return { average: average, status: getStatus(average) };
}
