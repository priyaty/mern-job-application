import User from "../models/UserModel.js";

export const verifyUser = async (req, res, next) => {
  const userId = req.decoded.userId;

  const user = await User.findOne({ _id: userId });

  if (!user)
    return res.status(StatusCodes.NOT_FOUND).json({ msg: "user not found" });

  req.user = user;
  next();
};
