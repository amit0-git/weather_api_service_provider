import { Box, Container, Typography, Link, Grid } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'grey.900',
        color: 'white',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              WeatherAPI Pro
            </Typography>
            <Typography variant="body2" color="grey.400">
              Professional weather data API for developers and businesses. Get accurate, real-time weather information.
            </Typography>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Product
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="/pricing" color="grey.400" underline="hover">
                Pricing
              </Link>
              <Link href="/docs" color="grey.400" underline="hover">
                Documentation
              </Link>
              <Link href="#features" color="grey.400" underline="hover">
                Features
              </Link>
              <Link href="#api" color="grey.400" underline="hover">
                API Reference
              </Link>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Support
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="#help" color="grey.400" underline="hover">
                Help Center
              </Link>
              <Link href="#contact" color="grey.400" underline="hover">
                Contact Us
              </Link>
              <Link href="#status" color="grey.400" underline="hover">
                Status
              </Link>
              <Link href="#community" color="grey.400" underline="hover">
                Community
              </Link>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Company
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="#about" color="grey.400" underline="hover">
                About
              </Link>
              <Link href="#blog" color="grey.400" underline="hover">
                Blog
              </Link>
              <Link href="#careers" color="grey.400" underline="hover">
                Careers
              </Link>
              <Link href="#privacy" color="grey.400" underline="hover">
                Privacy
              </Link>
            </Box>
          </Grid>
        </Grid>
        
        <Box sx={{ borderTop: 1, borderColor: 'grey.800', pt: 3, mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="grey.400">
            © 2024 WeatherAPI Pro. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
