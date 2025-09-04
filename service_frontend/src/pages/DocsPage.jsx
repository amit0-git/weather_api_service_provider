import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
  Divider,
} from '@mui/material';
import { useState } from 'react';
import CodeIcon from '@mui/icons-material/Code';
import SecurityIcon from '@mui/icons-material/Security';
import CloudIcon from '@mui/icons-material/Cloud';
import HistoryIcon from '@mui/icons-material/History';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';

const DocsPage = () => {
  const [activeSection, setActiveSection] = useState('getting-started');

  const sections = [
    { id: 'getting-started', title: 'Getting Started', icon: <CodeIcon /> },
    { id: 'authentication', title: 'Authentication', icon: <SecurityIcon /> },
    { id: 'current-weather', title: 'Current Weather', icon: <CloudIcon /> },
    { id: 'forecast', title: 'Forecast', icon: <CloudIcon /> },
    { id: 'historical', title: 'Historical Data', icon: <HistoryIcon /> },
    { id: 'alerts', title: 'Weather Alerts', icon: <WarningIcon /> },
    { id: 'errors', title: 'Error Handling', icon: <ErrorIcon /> },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'getting-started':
        return (
          <Box>
            <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
              Getting Started
            </Typography>
            <Typography variant="body1" paragraph>
              Welcome to WeatherAPI Pro! This guide will help you get up and running quickly.
            </Typography>
            
            <Typography variant="h5" component="h2" gutterBottom fontWeight={600} sx={{ mt: 4 }}>
              Quick Start
            </Typography>
            <Typography variant="body1" paragraph>
              To start using our API, you'll need an API key. Sign up for a free account to get your key.
            </Typography>
            
            <Typography variant="h6" component="h3" gutterBottom fontWeight={600} sx={{ mt: 3 }}>
              1. Get Your API Key
            </Typography>
            <Typography variant="body1" paragraph>
              Sign up for a free account and get your API key from the dashboard.
            </Typography>
            
            <Typography variant="h6" component="h3" gutterBottom fontWeight={600} sx={{ mt: 3 }}>
              2. Make Your First Request
            </Typography>
            <Paper sx={{ p: 2, backgroundColor: 'grey.50', my: 2 }}>
              <Typography component="pre" sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
{`curl "https://api.weatherapipro.com/v1/current.json?key=YOUR_API_KEY&q=London"`}
              </Typography>
            </Paper>
            
            <Typography variant="h6" component="h3" gutterBottom fontWeight={600} sx={{ mt: 3 }}>
              3. Parse the Response
            </Typography>
            <Paper sx={{ p: 2, backgroundColor: 'grey.50', my: 2 }}>
              <Typography component="pre" sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
{`{
  "location": {
    "name": "London",
    "country": "United Kingdom"
  },
  "current": {
    "temp_c": 15,
    "condition": {
      "text": "Partly cloudy"
    }
  }
}`}
              </Typography>
            </Paper>
          </Box>
        );
        
      case 'authentication':
        return (
          <Box>
            <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
              Authentication
            </Typography>
            <Typography variant="body1" paragraph>
              All API requests require authentication using your API key.
            </Typography>
            
            <Typography variant="h6" component="h3" gutterBottom fontWeight={600} sx={{ mt: 3 }}>
              API Key
            </Typography>
            <Typography variant="body1" paragraph>
              Include your API key in every request as a query parameter:
            </Typography>
            <Paper sx={{ p: 2, backgroundColor: 'grey.50', my: 2 }}>
              <Typography component="pre" sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
{`https://api.weatherapipro.com/v1/current.json?key=YOUR_API_KEY&q=London`}
              </Typography>
            </Paper>
            
            <Typography variant="h6" component="h3" gutterBottom fontWeight={600} sx={{ mt: 3 }}>
              Rate Limits
            </Typography>
            <Typography variant="body1" paragraph>
              Rate limits vary by plan. Free tier allows 1,000 calls per month.
            </Typography>
          </Box>
        );
        
      case 'current-weather':
        return (
          <Box>
            <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
              Current Weather
            </Typography>
            <Typography variant="body1" paragraph>
              Get current weather conditions for any location.
            </Typography>
            
            <Typography variant="h6" component="h3" gutterBottom fontWeight={600} sx={{ mt: 3 }}>
              Endpoint
            </Typography>
            <Paper sx={{ p: 2, backgroundColor: 'grey.50', my: 2 }}>
              <Typography component="pre" sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
{`GET /v1/current.json`}
              </Typography>
            </Paper>
            
            <Typography variant="h6" component="h3" gutterBottom fontWeight={600} sx={{ mt: 3 }}>
              Parameters
            </Typography>
            <Typography variant="body2" component="div">
              <strong>key</strong> (required): Your API key<br/>
              <strong>q</strong> (required): Location query (city name, coordinates, etc.)<br/>
              <strong>aqi</strong> (optional): Include air quality data (yes/no)
            </Typography>
          </Box>
        );
        
      default:
        return (
          <Box>
            <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
              {sections.find(s => s.id === activeSection)?.title}
            </Typography>
            <Typography variant="body1" paragraph>
              Documentation for this section is coming soon. Please check back later.
            </Typography>
          </Box>
        );
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Sidebar */}
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Documentation
              </Typography>
              <List>
                {sections.map((section) => (
                  <ListItem key={section.id} disablePadding>
                    <ListItemButton
                      selected={activeSection === section.id}
                      onClick={() => setActiveSection(section.id)}
                    >
                      <Box sx={{ mr: 1, display: 'flex', alignItems: 'center' }}>
                        {section.icon}
                      </Box>
                      <ListItemText primary={section.title} />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Content */}
        <Grid item xs={12} md={9}>
          <Paper sx={{ p: 4 }}>
            {renderContent()}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DocsPage;
