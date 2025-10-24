export function isFieldEmpty(field) {
  if (typeof field === "number") field = field.toString().trim();
  if (typeof field === "boolean") {
    console.log(`rj_ boolean false empty`);
    field = field.toString().trim();
  }

  if (!field || field.toString().trim() === "") {
    return true;
  }

  if (field === null || field === undefined) {
    return true;
  }

  if (typeof field === "string" && field.trim().length === 0) {
    return true;
  }

  if (Array.isArray(field) && field.length === 0) {
    return true;
  }

  if (typeof field === "object" && Object.keys(field).length === 0) {
    return true;
  }

  return false;
}

export function isNumberValid(num) {
  const numStr = num.toString() + "";

  if (Number.isNaN(Number.parseFloat(numStr))) return false;
  return true;
}

export function areFieldsEmpty(fields) {
  if (fields.some((field) => isFieldEmpty(field))) return true;
  return false;
}

export function isEmailValid(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
}

export function isDateValid(dateString) {
    if(typeof dateString !== "string") dateString = dateString.toString().trim();

    const dateObj = new Date(dateString);
    return !isNaN(dateObj.valueOf());
}

export function areLoginFieldsValid(email, password) {
    let isValid = true;
    let resultObj = {
        isValid: null,
        data: {
            email: "",
            password: "",
        }
    }


    // Check all
    if(areFieldsEmpty([email, password])) {
        isValid = false;
        if(isFieldEmpty(email)) {
            resultObj.data.email = "All fields are required";
        }
        if(isFieldEmpty(password)) {
            resultObj.data.password = "All fields are required";
        }
    }

    if(!isEmailValid(email)) resultObj.data.email = "Please enter valid value";


    resultObj.isValid = isValid;

    return resultObj;
}