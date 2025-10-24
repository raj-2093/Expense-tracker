import mongoose from "mongoose";
import { Transaction } from "../models/Transaction.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse, apiResponseMessages } from "../utils/ApiResponse.js";
import {
  areFieldsEmpty,
  isDateValid,
  isFieldEmpty,
  isNumberValid,
} from "../utils/validations.js";
import { asyncHandler } from "../utils/wrappers.js";

export const addTransaction = asyncHandler(async (req, res) => {

  /**
   * {userId, icon, category, date, amount, isExpense} <= req.body
   *
   * auth middleware
   * throw error if user token is not valid
   *
   * core logic
   * throw error if (category, date, amount, isExpense) are empty
   * throw error if (amount) is not a valid number
   * throw error if (isExpense) is not a valid boolean
   * create a transaction with given details
   * send success response with created transaction details
   *
   */

  const { icon, category, date, amount, isExpense } = req.body;
  let user = req.user;
  let isExpenseBool;

  if (areFieldsEmpty([category, date, amount, isExpense])) {
    throw new ApiError(400, apiResponseMessages.common.emptyField);
  }

  if (!(typeof amount === "number")) {
    throw new ApiError(
      400,
      apiResponseMessages.common.invalidField("amount", "number")
    );
  }

  isExpense.toString().trim() == "true"
    ? (isExpenseBool = true)
    : (isExpenseBool = false);

  if(!isDateValid(date)) {
    throw new ApiError(
      400,
      "Invalid date format"
    );
  }

    let dateStandard = new Date(date);

  const transaction = await Transaction.create({
    icon,
    category,
    date: dateStandard,
    amount: { currency: user.currency, value: amount },
    isExpense: isExpenseBool,
    user: user._id,
  });

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        transaction,
        apiResponseMessages.common.createdSuccessfully(
          isExpenseBool ? "Expense Transaction" : "Income Transaction"
        )
      )
    );
});

export const getTransactions = asyncHandler(async (req, res) => {
  /**
   * {showExpense, showIncome} <= req.params
   * By default showExpense, showIncome are true
   * By pageSize is 10, cursor is null
   * 
   */

  let { showExpense, showIncome, pageSize, cursor } = req.query;
  let user = req.user;
  let isExpense;

  let transactions;

  if (isFieldEmpty(showExpense)) {
    showExpense = true;
  } else {
    showExpense = showExpense == "true" ? true : false;
  }

  if (isFieldEmpty(showIncome)) {
    showIncome = true;
  } else {
    showIncome = showIncome == "true" ? true : false;
  }

  if(!isFieldEmpty(pageSize) && isNumberValid(pageSize)) {
    pageSize = Number.parseInt(pageSize);
  } else {
    pageSize = 10;
  }

  if (isFieldEmpty(cursor)) {
    cursor = null;
  } else {
    if (mongoose.Types.ObjectId.isValid()) {
      throw new ApiError(401, "Please enter valid object id");
    }
  }

  if (!showExpense && !showIncome) {
    return res
      .status(204)
      .json(
        new ApiResponse(
          204,
          [],
          apiResponseMessages.common.noTransactionsFoundGivenFilter
        )
      );
  }

  // let transactions = await Transaction.find({ user: user._id, isExpense: showExpense }).sort({
  //   date: -1,
  // });

  if (cursor) {
    const targetDocument = await Transaction.findById(targetId).sort({ _id: cursor }).exec();

    if(!targetDocument) {
      throw new ApiError(401, "No document found at the given cursor");
    }

    const skipCount = await Transaction.countDocuments({ _id: { $lt: targetDocument._id } }).sort({ _id: cursor }).exec();

    const documentsAfter = await Transaction.find({ user: user._id, isExpense: showExpense }).sort({ _id: cursor }).skip(skipCount + 1).sort({ data: -1 }).exec();

    transactions = documentsAfter;
  } else {
    if(showExpense && showIncome) {
      transactions = await Transaction.find({ user: user._id }).sort({
        date: -1,
      });
    } else {
      isExpense = showExpense;
      transactions = await Transaction.find({ user: user._id, isExpense: isExpense }).sort({
        date: -1,
      });
    }
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        transactions,
        apiResponseMessages.common.transactionsFetched
      )
    );
});

export const editTransaction = asyncHandler(async (req, res) => {
  /**
   * { transactionId, newData } <= req.body
   * user <= req.user
   * throw error if newData is empty
   * throw error if newData contains keys outside/different of/from ["icon", "category", "date", "amount", "isExpense"]
   * if (amount) present, throw error if (amount) is not a valid number
   * if (date) present, throw error if (date) is not a valid Date
   * 
   */

  const { transactionId, newData } = req.body;
  const user = req.user;
  const transaction = req.transaction;

  if(isFieldEmpty(newData)) {
    throw new ApiError(400, apiResponseMessages.common.emptyField);
  }

  if(typeof newData !== 'object') {
    throw new ApiError(400, apiResponseMessages.common.invalidField("newData", "object"));
  }

  let keysOfNewData = Object.keys(newData);
  const expectedKeys = Object.keys(transaction._doc).filter((key) => {
    return !["_id", "user", "createdAt", "updatedAt","__v"].includes(key)
  });

  keysOfNewData.forEach((keyOfNewData) => {
    if(!expectedKeys.includes(keyOfNewData)) {
      throw new ApiError(400, `${keyOfNewData} is not a valid transaction field`)
    }
  })

  if(keysOfNewData.includes("amount") && !(typeof newData.amount === "number")) {
    throw new ApiError(
      400,
      apiResponseMessages.common.invalidField("amount", "number")
    );
  }

  if(keysOfNewData.includes("date") && !isDateValid(newData.date)) {
    throw new ApiError(
      400,
      "Invalid date format"
    );
  }

  if(keysOfNewData.includes("amount")) {
    transaction.amount.value = newData.amount;
    keysOfNewData = keysOfNewData.filter(key => key != "amount")
  }
  
  keysOfNewData.forEach((keyOfNewData) => {
    // transaction.set(keyOfNewData, newData[keyOfNewData]);
    transaction[keyOfNewData] = newData[keyOfNewData];
  })

  await transaction.save();

  return res.status(200).json(new ApiResponse(200, transaction, "Transaction updated successfully!"));
})

export const removeTransaction = asyncHandler(async (req, res) => {
  /**
   * { transactionId } <= req.body
   * middleware - authorize user for the action
   * 
   * delete transaction
   */

  const {transactionId} = req.body;
  await Transaction.findOneAndDelete({_id: transactionId});

  return res.status(204).json(new ApiResponse(204, {}, "Transaction Deleted Successfully"))
})
