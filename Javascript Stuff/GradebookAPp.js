function getAverage(scoresArray){
  let totalScores = 0;
  let avgScores = 0;
  for(const score of scoresArray){
    totalScores += score;
  }
  avgScores = totalScores / scoresArray.length;
  return avgScores;
}

function getGrade(score){
  if(score == 100){
    return "A+";
  } else if(score <= 99 && score >= 90){
    return "A";
  } else if(score <= 89 && score >= 80){
    return "B";
  } else if(score <= 79 && score >= 70){
    return "C";
  } else if(score <= 69 && score >= 60){
    return "D";
  } else {
    return "F";
  }
}

function hasPassingGrade(score){
  const grade = getGrade(score);
  if(grade != "F"){
    return true;
  } else {
    return false;
  }
}

function studentMsg(scoresArray, score){
  const classAvg = getAverage(scoresArray);
  const scoreGrade = getGrade(score);
  const isPassing = hasPassingGrade(score);
  const scoreRemark = (isPassing) ? "You passed the course" : "You failed the course";
  return `Class average: ${classAvg}. Your grade: ${scoreGrade}. ${scoreRemark}.`;
}

console.log(studentMsg([92, 88, 12, 77, 57, 100, 67, 38, 97, 89], 37));