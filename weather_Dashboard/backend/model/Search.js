import mongoose from "mongoose";

const searchSchema = mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
      trim: true,
    },
    searchedAt: {
      type: Date,
      default: Date.now,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const search = mongoose.model("Search", searchSchema);

export default search;
