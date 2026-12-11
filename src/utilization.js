// Facility utilization: the share of available hours that were booked.

// Average of a list of utilization percentages.
function averageUtilization(values) {
  const sum = values.reduce((a, b) => a + b, 0);
  return sum / values.length;
}

module.exports = { averageUtilization };
