function getRandomPhone() {
  return "09" + Math.floor(100000000 + Math.random() * 900000000).toString();
}

function getRandomScore() {
  return +(Math.random() * 10).toFixed(2);
}

function getRandomPercentage() {
  return Math.floor(Math.random() * 101);
}

function getScoreCategory(score: number) {
  if (score >= 8) return { category: "Green", color: "#2196F3" };
  if (score >= 6) return { category: "Amber", color: "#4CAF50" };

  return { category: "Red", color: "#F44336" };
}

function getRandomDate() {
  const start = new Date(2023, 0, 1).getTime();
  const end = new Date(2023, 11, 31).getTime();
  const date = new Date(start + Math.random() * (end - start));
  return date.toISOString().split("T")[0];
}

function getRandomTime() {
  const hour = Math.floor(Math.random() * 12) + 1;
  const minute = Math.floor(Math.random() * 60);
  const ampm = Math.random() > 0.5 ? "AM" : "PM";
  return `${hour}:${minute.toString().padStart(2, "0")} ${ampm}`;
}

export const report_data = Array.from({ length: 100 }, () => {
  const score = getRandomScore();
  const { category, color } = getScoreCategory(score);
  return {
    phone: getRandomPhone(),
    total_score: score,
    score_percentage: getRandomPercentage(),
    score_category: category,
    score_category_color: color,
    score_At_date: getRandomDate(),
    score_At_time: getRandomTime(),
  };
});
