import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    quantity: {
        type: Number,
        required: true,
        default: 1,
        min: 1,
        validate: {
            validator: Number.isInteger,
            message: "Quantity must be a positive integer"
        }
    },
    totalPrice: {
        type: Number,
        required: true,
        default: 0
    },
    image: {
        type: String
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    }
}, {
    timestamps: true
});

cartSchema.pre("validate", function () {
    if (typeof this.price === "number" && typeof this.quantity === "number") {
        this.totalPrice = this.price * this.quantity;
    }
});

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;
