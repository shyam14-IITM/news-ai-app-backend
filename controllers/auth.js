import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const checkAuth = (req, res) => {
  const { token } = req.cookies;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("DECODE IN CHECK AUTH", decoded);
    res
      .status(200)
      .json({ name: decoded.name, email: decoded.email, auth: true });
  } catch (error) {
    console.log("bad auth");
    res
      .status(401)
      .json({auth: false });
  }
};
export const register = async (req, res) => {
  const { email, password, name } = req.body;
  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const createdUser = await User.create({
      email,
      password: hashedPassword,
      name,
    });
    console.log(createdUser);
    const SECRET = process.env.JWT_SECRET;
    const token = jwt.sign({ id: createdUser._id, name: createdUser.name, email: createdUser.email  }, SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    res.status(200).json({ email, name: name });
  } catch (error) {
    console.error({errorResp: error.errorResponse.code});
    if(error.errorResponse.code == 11000)
      res.status(409).json({error:{email: "Email already in use"}});
  }
};
export const login = async (req, res) => {
  const { email, password } = req.body;
  console.log({ email, password });
  const user = await User.findOne({ email });
  console.log(user);
  if (!user) {
    return res.status(401).json({ error:{ email: "User does not exist" }});
  }
  try {
    const isMatch = await bcrypt.compare(password, user.password);
    console.log({ isMatch });
    if (!isMatch) {
      return  res.status(401).json({error:{password: "Wrong password"}});
;
    }
    const SECRET = process.env.JWT_SECRET;
    const token = jwt.sign({ id: user._id, name: user.name, email: user.email }, SECRET, { expiresIn: "7d" });
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    res.status(200).json({ email, name: user.name });
  } catch (error) {
    console.error(error);
  }
};

export const logout = (req, res) => {
  const token = req.cookies.token;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded); // { id: "123", iat: ..., exp: ... }
    res.cookie("token", "logout", {
      httpOnly: true,
      maxAge: 1,
    });
    res.status(200).send("logged out");
  } catch (err) {
    console.log("Invalid or expired token");
  }
};
