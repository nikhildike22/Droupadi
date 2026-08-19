import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      trim: true
    },
    serviceType: {
      type: String,
      required: true,
      enum: ["function-lawn", "hotel", "brick-supply"]
    },
    date: {
      type: String,
      trim: true
    },
    quantity: {
      type: String,
      trim: true
    },
    budget: {
      type: String,
      trim: true
    },
    message: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
