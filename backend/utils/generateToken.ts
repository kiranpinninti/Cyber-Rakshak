import jwt from 'jsonwebtoken';

const generateToken = (id: string): string => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret_development_only', {
    expiresIn: '30d',
  });
};

export default generateToken;
