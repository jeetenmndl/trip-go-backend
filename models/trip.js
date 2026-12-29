import mongoose from "mongoose";

const budgetSchema = new mongoose.Schema(
    {
        total : {
            type: Number,
            required: true,
        },
        spent: {
            type: Number, 
            default: 0,
        }
    }
);


const expenseSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        amount: {
            type: Number,
            required: true
        },
        date: {
            type: Date,
            default: Date.now(),
        }
    }
)

const tripSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
        },
        destinations: [ 
            {
                type: String,
                required: true
            }
         ],
        budget: budgetSchema,
        expenses: expenseSchema,
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        }
    },
    {
        timestamps: true
    }
);

const Trip = mongoose.model("Trip", tripSchema);

export default Trip;