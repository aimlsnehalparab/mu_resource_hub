const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("🔍 Incoming Authorization header:", authHeader);

  // Check for Bearer token
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log("❌ No Bearer token provided");
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Decode token
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("✅ Token Decoded:", decoded);

    // Attach decoded user (id, name, email, role) to request object
    req.user = decoded;

    next();
  } catch (err) {
    console.error('Token verification failed:', err.message);
    return res.status(403).json({ message: 'Invalid token' });
  }
};

module.exports = authMiddleware;
