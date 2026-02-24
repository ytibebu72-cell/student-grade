function calculateGrade() {

    var s1 = parseFloat(document.getElementById("sub1").value);
    var s2 = parseFloat(document.getElementById("sub2").value);
    var s3 = parseFloat(document.getElementById("sub3").value);

    if (isNaN(s1) || isNaN(s2) || isNaN(s3)) {
        document.getElementById("result").innerHTML = "Please enter all marks.";
        return;
    }

    var total = s1 + s2 + s3;
    var average = total / 3;
    var grade;

    if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    document.getElementById("result").innerHTML =
        "Total: " + total +
        "<br>Average: " + average.toFixed(2) +
        "<br>Grade: " + grade;
}

function resetFields() {
    document.getElementById("sub1").value = "";
    document.getElementById("sub2").value = "";
    document.getElementById("sub3").value = "";
    document.getElementById("result").innerHTML = "";
}
