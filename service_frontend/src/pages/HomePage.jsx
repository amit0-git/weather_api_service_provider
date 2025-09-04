import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Paper,
  useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  Speed,
  CheckCircle,
  Api,
  DataUsage,
  Security,
  AttachMoney,
} from "@mui/icons-material";

const HomePage = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  const features = [
    {
      icon: <Speed sx={{ fontSize: 40 }} />,
      title: "Lightning Fast",
      description:
        "Get weather data in milliseconds with our optimized infrastructure and global CDN.",
    },
    {
      icon: <CheckCircle sx={{ fontSize: 40 }} />,
      title: "Highly Accurate",
      description:
        "99.9% uptime with data from multiple weather stations and advanced forecasting models.",
    },
    {
      icon: <Api sx={{ fontSize: 40 }} />,
      title: "Easy Integration",
      description:
        "Simple REST API with comprehensive documentation and SDKs for popular languages.",
    },
    {
      icon: <DataUsage sx={{ fontSize: 40 }} />,
      title: "Rich Data",
      description:
        "Current conditions, forecasts, historical data, and specialized weather alerts.",
    },
    {
      icon: <Security sx={{ fontSize: 40 }} />,
      title: "Secure & Reliable",
      description:
        "Enterprise-grade security with API key management and usage analytics.",
    },
    {
      icon: <AttachMoney sx={{ fontSize: 40 }} />,
      title: "Flexible Pricing",
      description:
        "Start free with generous limits, scale as you grow with transparent pricing.",
    },
  ];

  const stats = [
    { value: "99.9%", label: "Uptime SLA" },
    { value: "50ms", label: "Average Response Time" },
    { value: "10K+", label: "Happy Developers" },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: "white",
          py: 12,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom fontWeight={700}>
            Professional Weather Data API
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
            Get accurate, real-time weather information for your applications.
            Trusted by thousands of developers worldwide.
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate("/signup")}
              sx={{
                backgroundColor: "white",
                color: "primary.main",
                "&:hover": {
                  backgroundColor: "grey.100",
                },
              }}
            >
              Start Free Trial
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate("/docs")}
              sx={{
                borderColor: "white",
                color: "white",
                "&:hover": {
                  borderColor: "white",
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                },
              }}
            >
              View Documentation
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography variant="h3" component="h2" gutterBottom fontWeight={600}>
            Why Choose WeatherAPI Pro?
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: "auto" }}
          >
            Powerful features designed for developers and businesses
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  textAlign: "center",
                  transition: "transform 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: "50%",
                      backgroundColor: "primary.main",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography
                    variant="h5"
                    component="h3"
                    gutterBottom
                    fontWeight={600}
                  >
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Stats Section */}
      <Box sx={{ backgroundColor: "grey.50", py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={12} sm={4} key={index}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography
                    variant="h2"
                    component="div"
                    color="primary.main"
                    fontWeight={700}
                    gutterBottom
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="md" sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h3" component="h2" gutterBottom fontWeight={600}>
          Ready to Get Started?
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Join thousands of developers using WeatherAPI Pro
        </Typography>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/signup")}
          >
            Start Free Trial
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate("/pricing")}
          >
            View Pricing
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
