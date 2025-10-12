/**
 * Format a number to have commas as thousand separators. If the input is not a number, return the input unchanged.
 * @param {number} num - The number to be formatted.
 * @returns {string} The formatted number or the unchanged input.
 */
export const formatNumbers = (num) => {
    try{
        let formatted = num.toLocaleString();
        return formatted;
    }
    catch{
        return num
    }
}

export const toNumber = (val) => (val === "" || val == null ? undefined : Number(val));


export const getRequestBody = (data) => {
    const requestBody = {
        LOAN: Number(data.loanAmount),
        MORTDUE: Number(data.previousDues),
        VALUE: Number(data.pledgedValue),
        YOJ: Number(data.yearOfExperience),
        DEROG: Number(data.derogatoryReports),
        DELINQ: Number(data.delinquencies),
        CLAGE: Number(data.oldestCredit),
        NINQ: Number(data.recentEnquiries),
        CLNO: Number(data.openAccounts),
        DEBTINC: Number(data.debtToIncome),
        JOB_Office: 0,
        JOB_Sales: 0,
        JOB_ProfExe: 0,
        JOB_Self: 0,
        JOB_Other: 0
    }
    requestBody.REASON_HomeImp = Number(data.reasonHomeImp === '1')
    switch (data.job) {
        case '1':
            requestBody.JOB_Office = 1
            break;
        case '2':
            requestBody.JOB_Sales = 1
            break;
        case '3':
            requestBody.JOB_ProfExe = 1
            break;
        case '4':
            requestBody.JOB_Self = 1
            break;
        case '5':
            requestBody.JOB_Other = 1
            break;
        default:
            break;
    }
    return requestBody
};

export const restrictUserInput = (event, expectedType='int', decimalPlaces=1) => {
    let value = event.target.value;
    if (value.includes('.')){
      if (expectedType === 'int') {
        event.target.value = parseInt(value).toString();
      }
      else if (expectedType === 'float' && value.split('.')[1].length > decimalPlaces) {
        event.target.value = value.split('.')[0] + '.' + value.split('.')[1].substring(0, decimalPlaces);
      }
    }
  };