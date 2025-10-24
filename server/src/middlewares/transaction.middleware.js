import { Transaction } from "../models/Transaction.model.js";
import { ApiError } from "../utils/ApiError.js";
import { apiResponseMessages } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/wrappers.js";

export const authorize = asyncHandler(async (req, _, next) => {
    /**
     * { user, transactionId } <= req.body
     * 
     * find transaction from transactionId
     * throw error if no transaction found
     * throw error if user of transaction is not the same as current user
     * 
     * 
     */

    const { transactionId} = req.body;
    const user = req.user;

    const transaction = await Transaction.findOne({
        _id: transactionId, user: user._id
    });

    if(!transaction || transaction === null) {
        throw new ApiError(404, apiResponseMessages.common.noDataFound("Transaction"))
    }

    req.transaction = transaction;

    next();
})