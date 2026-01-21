import express from 'express';

const router = express.Router();

router.post('/login', (req, res) => {
  // Handle user login
  res.send('Login route');
});

router.post('/signup', (req, res) => {
  // Handle user registration
  res.send('Signup route');
}); 
router.post('/logout', (req, res) => {
  // Handle user registration
  res.send('Logout route');
}); 

export default router;