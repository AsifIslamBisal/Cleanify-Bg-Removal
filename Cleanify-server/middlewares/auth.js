import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.json({ success: false, message: "Not Authorized Login Again" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.json({ success: false, message: "Not Authorized Login Again" });
    }

    
    const token_decode = jwt.decode(token);

    if (!token_decode) {
      return res.json({ success: false, message: "Invalid Token" });
    }

    
    req.body.clerkId = token_decode.sub;

    next();
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export default authUser;
