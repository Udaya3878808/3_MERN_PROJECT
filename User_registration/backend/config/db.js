import mongoose from "mongoose";

const connect_mongo = async () => {
  try {
    await mongoose.connect(process.env.MongoDB_URL);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("error In connecting mongoDb", error.message);
  }
};

export default connect_mongo;
