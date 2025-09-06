import Visitor from "../models/Visitor.js";

// Convert date to IST string
const toIST = (date) => {
  return new Date(date).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
};

// Track visitor entry
export const trackVisit = async (req, res) => {
  try {
    const ip = req.ip || req.headers["x-forwarded-for"] || "unknown";
    const userAgent = req.headers["user-agent"] || "unknown";

    const visitor = new Visitor({
      ip,
      userAgent,
      entryTime: new Date(),
    });

    await visitor.save();
    res.json({ message: "Entry tracked", visitorId: visitor._id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error tracking entry" });
  }
};

// Get all visitor entries (with IST times)
export const getAllEntries = async (req, res) => {
  try {
    const visitors = await Visitor.find().sort({ entryTime: -1 });

    const visitorsInIST = visitors.map((v) => ({
      _id: v._id,
      ip: v.ip,
      userAgent: v.userAgent,
      entryTime: toIST(v.entryTime),
      createdAt: toIST(v.createdAt),
      updatedAt: toIST(v.updatedAt),
    }));

    res.json(visitorsInIST);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching entries" });
  }
};
