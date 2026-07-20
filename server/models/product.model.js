import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        price: {
            type: Number,
            required: true,
            min: 1
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        image: {
            type: String,
            required: true
        },

        category: {
            type: mongoose.Types.ObjectId,
            ref: "Category",
            required: true
        },

        rating: {
            type: Number,
            default: 5,
            min: 1,
            max: 5
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export default mongoose.model("Product", productSchema);