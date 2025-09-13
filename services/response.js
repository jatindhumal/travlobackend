module.exports = (
  res,
  { success = true, data = null, message = "", errors = null, status = 200 }
) => {
  res.status(status).json({ success, data, message, errors });
};
