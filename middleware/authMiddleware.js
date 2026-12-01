const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization;
  const match = authorization && authorization.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return res.status(401).json({
      message: "Token autentikasi wajib disertakan."
    });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({
      message: "Konfigurasi autentikasi tidak tersedia."
    });
  }

  try {
    req.user = jwt.verify(match[1], secret);
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        message: "Token autentikasi tidak valid atau sudah kedaluwarsa."
      });
    }

    throw error;
  }

  return next();
}

module.exports = authMiddleware;