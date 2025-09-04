import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Card,
    CardContent,
    Link,
    Alert,
    Divider,
  } from '@mui/material';
  import { useState, useEffect } from 'react';
  import { Link as RouterLink, useNavigate } from 'react-router-dom';
  import { useDispatch, useSelector } from 'react-redux';
  import PersonAddIcon from '@mui/icons-material/PersonAdd';
  import { signupUser, clearError, clearMessage } from '../store/slices/authSlice';

  const SignupPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { loading, error, message } = useSelector((state) => state.auth);
    
    const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      company: '',
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
      // Clear any previous errors/messages when component mounts
      dispatch(clearError());
      dispatch(clearMessage());
    }, [dispatch]);

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
      // Clear error when user starts typing
      if (errors[name]) {
        setErrors(prev => ({
          ...prev,
          [name]: '',
        }));
      }
    };

    const validateForm = () => {
      const newErrors = {};
  
      if (!formData.firstName.trim()) {
        newErrors.firstName = 'First name is required';
      }
  
      if (!formData.lastName.trim()) {
        newErrors.lastName = 'Last name is required';
      }
  
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
  
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters';
      }
  
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
  
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      
      if (!validateForm()) {
        return;
      }

      dispatch(clearError());
      dispatch(clearMessage());
      
      const result = await dispatch(signupUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        company: formData.company,
      }));

      if (signupUser.fulfilled.match(result)) {
        // Success - redirect to login
        setTimeout(() => {
          navigate('/login', { 
            state: { message: 'Account created successfully! Please log in.' } 
          });
        }, 1500);
      }
    };
  
    return (
      <Box sx={{ minHeight: '80vh', display: 'flex', alignItems: 'center', py: 4 }}>
        <Container maxWidth="sm">
          <Card>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <PersonAddIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
                  Create Account
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Start your free trial today
                </Typography>
              </Box>

              {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
                </Alert>
              )}

              {message && (
                <Alert severity="success" sx={{ mb: 3 }}>
                  {message}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <TextField
                    fullWidth
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    error={!!errors.firstName}
                    helperText={errors.firstName}
                    required
                  />
                  <TextField
                    fullWidth
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    error={!!errors.lastName}
                    helperText={errors.lastName}
                    required
                  />
                </Box>
  
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  required
                  sx={{ mb: 2 }}
                />
  
                <TextField
                  fullWidth
                  label="Company (Optional)"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  sx={{ mb: 2 }}
                />
  
                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  error={!!errors.password}
                  helperText={errors.password}
                  required
                  sx={{ mb: 2 }}
                />
  
                <TextField
                  fullWidth
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                  required
                  sx={{ mb: 3 }}
                />
  
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{ mb: 2 }}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
  
                <Divider sx={{ my: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    OR
                  </Typography>
                </Divider>
  
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  sx={{ mb: 2 }}
                >
                  Sign up with Google
                </Button>
  
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary">
                    Already have an account?{' '}
                    <Link component={RouterLink} to="/login" fontWeight={600}>
                      Sign in
                    </Link>
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Container>
      </Box>
    );
  };
  
  export default SignupPage;