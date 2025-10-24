import mongoose, {Schema} from "mongoose"

const transactionSchema = new Schema({
    icon: {
        type: String,
        trim: true,
        default: "💸"
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    date: {
        type: Date,
        required: true,
    },
    amount: {
        currency: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Currency",
            required: true
        },
        value: {
            type: Number,
            required: true
        },
    },
    isExpense: {
        type: Boolean,
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {timestamps: true});


export const Transaction = mongoose.model("Transaction", transactionSchema);