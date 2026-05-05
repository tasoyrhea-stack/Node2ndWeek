const curvegrade = function(score){
    return score + 5;
}
const passFail = function(score){
    return score >= 60 ? "pass" : "fail";
};

function processStudent(score, logicfunction){
    let result = logicfunction(score); //58
    console.log("Processed Result: " + result); //58
}

processStudent(58, passFail);
processStudent(58, curvegrade);