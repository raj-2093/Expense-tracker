class ApiResponse {
  constructor(statusCode, data, message = "Success") {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }
}

const apiResponseMessages = {
  auth: {
    userRegisteration: {
      success: "User Registered Successfully !",
      error: "Error while registering user. Please try again later.",
      userAlreadyExists: "User already exists"
    },
    login: {
      success: "User logged in Successfully !",
      error: "Error while logging user in. Please try again later.",
      userDoesNotExist: "No user found for given email address",
      incorrectPassword: "Incorrect Password"
    },
  },

  common: {
    emptyField: "All fields are required",
    invalidField: (fieldLabel, expectedType) => {
      return `${fieldLabel} is expected to be of ${expectedType} type`;
    },
    createdSuccessfully: (creationLabel) => {
      return `${creationLabel} created successfully`
    },
    noDataFound: (dataLabel) => {
      return `No ${dataLabel} found`
    },
    noTransactionsFoundGivenFilter: "Transactions not found for given filters",
    transactionsFetched: "Transactions fetched and sent successfully"
  },
};

export { ApiResponse, apiResponseMessages };
