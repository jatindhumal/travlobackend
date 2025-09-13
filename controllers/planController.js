const Plan = require("../models/plan");
const { paginate } = require("../services/paginate");

exports.getPlans = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, ...filters } = req.query;
    const query = {};
    if (filters.location) query.location = filters.location;
    if (filters.tags) query.tags = { $in: filters.tags.split(",") };
    if (filters.isActive !== undefined)
      query.isActive = filters.isActive === "true";
    const plans = await paginate(Plan, query, { page, limit });
    // Add full image URL to each result
    const baseUrl = `${req.protocol}://${req.get("host")}/uploads/`;
    const resultsWithImageUrl = plans.results.map((plan) => ({
      ...plan.toObject(),
      image: plan.image ? baseUrl + plan.image : null,
    }));
    res.json({
      success: true,
      data: {
        ...plans,
        results: resultsWithImageUrl,
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.createPlan = async (req, res, next) => {
  try {
    const { title, description, price, location, tags } = req.body;
    const image = req.file ? req.file.filename : undefined;
    const plan = await Plan.create({
      title,
      description,
      price,
      location,
      tags,
      image,
    });
    res.status(201).json({ success: true, data: plan });
  } catch (err) {
    next(err);
  }
};
