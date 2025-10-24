export const apiBaseUrl = import.meta.env.VITE_API_SERVER_BASE_URL;

export const apiEndpoints = {
    auth: {
        login: apiBaseUrl + "user/login",
        signup: apiBaseUrl + "",
        logout: apiBaseUrl + "",
        refreshAccessToken: apiBaseUrl + "user/refresh-access-token"
    },
    transaction: {
        get: {
            getExpenses: apiBaseUrl + "",
            getIncomes: apiBaseUrl + "",
            allTransactions: apiBaseUrl + ""
        },
        addTransaction: apiBaseUrl + "",
        editTransaction: apiBaseUrl + "",
        removeTransaction: apiBaseUrl + ""
    }
}