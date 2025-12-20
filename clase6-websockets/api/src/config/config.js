const path = require("path");

module.exports = {
PORT: 3000,
paths: {
  public: path.join(__dirname, "../../public"),
  views: path.join(__dirname, "../views"),
  },
};