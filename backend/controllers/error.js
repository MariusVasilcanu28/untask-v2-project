const get404 = (err, req, res, next) => {
  console.log(err);
  res.status(404).json({ message: "Route not found" });
};

const get500 = (err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
};

export default { get404, get500 };
