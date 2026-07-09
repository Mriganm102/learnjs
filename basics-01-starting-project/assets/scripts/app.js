const defaultReseult = 0;
let currentResult = defaultReseult;
currentResult += 10
let calculationDescription = `${currentResult} + 10 / 2 - 5`;
let errorMessage = 'An error \noccurred';
outputResult(currentResult, '');
let logEntries = [];

function writeToLog(opID, resultBefore, opNum, newResult) {
     const logEntry = {
        operation: opID,
        previousResult: resultBefore,
        number: opNum,
        result: newResult
     }
    logEntries.push(logEntry);
    console.log(logEntries);
}


function add() {
    const description = `${currentResult} + ${userInput.value}`
    const initialResult = currentResult;
    currentResult = currentResult + +(userInput.value);
    outputResult(currentResult, description);
    writeToLog('ADD', initialResult, userInput.value, currentResult)
}

function subtract() {
    const description = `${currentResult} - ${userInput.value}`
    const initialResult = currentResult;
    currentResult -= +(userInput.value);
    outputResult(currentResult, description);
    writeToLog('SUBTRACT', initialResult, userInput.value, currentResult)

}

function multiplication() {
    const description = `${currentResult} x ${userInput.value}`
    const initialResult = currentResult;
    currentResult = currentResult * +(userInput.value);
    outputResult(currentResult, description);
        writeToLog('MULTIPLY', initialResult, userInput.value, currentResult)

}

function division() {
    const description = `${currentResult} / ${userInput.value}`
    const initialResult = currentResult;
    currentResult = currentResult / +(userInput.value);
    outputResult(currentResult, description);
        writeToLog('DIVIDE', initialResult, userInput.value, currentResult)

}

addBtn.addEventListener('click', add);
subtractBtn.addEventListener('click', subtract)
multiplyBtn.addEventListener('click', multiplication)
divideBtn.addEventListener('click', division)


