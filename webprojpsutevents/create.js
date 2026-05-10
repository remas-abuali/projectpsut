window.onload = function () {
  var form = document.querySelector("form");

  form.onsubmit = function () {
    var startDate = document.getElementById("start_date").value;
    var endDate = document.getElementById("end_date").value;
    var startTime = document.getElementById("start_time").value;
    var endTime = document.getElementById("end_time").value;

    if (new Date(endDate) < new Date(startDate)) {
      alert("End date cannot be before start date.");
      return false;
    }

    if (startDate === endDate && endTime < startTime) {
      alert("End time cannot be before start time.");
      return false;
    }
  };
};
