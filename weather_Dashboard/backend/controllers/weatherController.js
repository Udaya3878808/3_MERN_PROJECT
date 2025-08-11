import axios from "axios";
import Search from "../model/Search.js";

export const getWeather = async (req, res) => {
  const city = req.params.city;
  const ApiKey = process.env.WEARTHER_API_KEY;
  console.log("OPENWEATHER API KEY:", ApiKey);
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${ApiKey}&units=metric`
    );

    // save search

    await Search.create({ city, user: req.user.userId });
    res.json(response.data);
  } catch (error) {
    res.status(404).json({ message: "city not found" });
  }
};

export const searchHistory = async (req, res) => {
  try {
    const cityQuery = req.query.city;
    const userId = req.user.userId;

    if (cityQuery) {
      const cityResults = await Search.find({
        user: userId,
        city: { $regex: new RegExp(`^${cityQuery}$`, "i") },
      }).sort({ searchedAt: -1 });

      if (!cityResults) {
        return res.status(404).json({ message: "City not found in history" });
      }

      return res.json(cityResults);
    }

    const history = await Search.find({ user: userId })
      .sort({ searchedAt: -1 })
      .limit(5);

    res.json(history);
  } catch (error) {
    res.status(404).json({ message: "error in fetching history" });
  }
};

export const deleteHistory = async (req, res) => {
  try {
    const weather = await Search.findByIdAndDelete({
      _id: req.params.id,
      user: req.user.userId,
    });
    if (!weather) {
      res.status(400).json({ message: "city not found" });
    }
    res.json({ message: "deleted succefully" });
  } catch (error) {
    res.status(404).json({ message: "error in delete histrory" });
  }
};
