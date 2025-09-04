import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';

const PricingPage = () => {
  const navigate = useNavigate();

  const plans = [
    {
      name: 'Free',
      price: '0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        '1,000 API calls/month',
        'Current weather data',
        'Basic support',
        'Standard response time',
        'HTTP/HTTPS access',
      ],
      buttonText: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Developer',
      price: '19',
      period: 'per month',
      description: 'For individual developers',
      features: [
        '50,000 API calls/month',
        'Current weather + 5-day forecast',
        'Historical weather data',
        'Email support',
        'Faster response time',
        'JSON/XML responses',
      ],
      buttonText: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Business',
      price: '99',
      period: 'per month',
      description: 'For growing businesses',
      features: [
        '500,000 API calls/month',
        'All weather data types',
        'Weather alerts & warnings',
        'Priority support',
        'Custom response time',
        'Advanced analytics',
        'SLA guarantee',
      ],
      buttonText: 'Contact Sales',
      popular: false,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'per month',
      description: 'For large organizations',
      features: [
        'Unlimited API calls',
        'All features included',
        'Dedicated support',
        'Custom integrations',
        'On-premise deployment',
        'Custom SLA',
        '24/7 phone support',
      ],
      buttonText: 'Contact Sales',
      popular: false,
    },
  ];

  const faqs = [
    {
      question: 'What happens if I exceed my API limit?',
      answer: "We'll notify you when you're approaching your limit. You can upgrade your plan or purchase additional calls as needed.",
    },
    {
      question: 'Can I change my plan anytime?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any billing differences.',
    },
    {
      question: 'Do you offer custom enterprise solutions?',
      answer: 'Absolutely! Our Enterprise plan includes custom pricing, dedicated support, and tailored solutions for large organizations.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and for Enterprise customers, we can arrange invoicing and bank transfers.',
    },
  ];

  return (
    <Box>
      {/* Header */}
      <Box sx={{ backgroundColor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h3" component="h1" gutterBottom fontWeight={700}>
              Simple, Transparent Pricing
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Choose the plan that fits your needs. Upgrade or downgrade at any time.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Pricing Cards */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {plans.map((plan, index) => (
            <Grid item xs={12} sm={6} lg={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  position: 'relative',
                  border: plan.popular ? 2 : 1,
                  borderColor: plan.popular ? 'primary.main' : 'divider',
                  transform: plan.popular ? 'scale(1.05)' : 'none',
                  transition: 'transform 0.3s ease-in-out',
                  '&:hover': {
                    transform: plan.popular ? 'scale(1.05) translateY(-4px)' : 'translateY(-4px)',
                  },
                }}
              >
                {plan.popular && (
                  <Chip
                    label="Most Popular"
                    color="primary"
                    sx={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                    }}
                  />
                )}
                
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h5" component="h3" gutterBottom fontWeight={600}>
                    {plan.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {plan.description}
                  </Typography>
                  
                  <Box sx={{ my: 3 }}>
                    <Typography
                      variant="h3"
                      component="div"
                      color="primary.main"
                      fontWeight={700}
                    >
                      ${plan.price}
                      {plan.price !== 'Custom' && (
                        <Typography component="span" variant="h6" color="text.secondary">
                          /{plan.period}
                        </Typography>
                      )}
                    </Typography>
                  </Box>
                  
                  <List sx={{ mb: 3 }}>
                    {plan.features.map((feature, featureIndex) => (
                      <ListItem key={featureIndex} sx={{ px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <CheckIcon color="success" />
                        </ListItemIcon>
                        <ListItemText
                          primary={feature}
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                  
                  <Button
                    variant={plan.popular ? 'contained' : 'outlined'}
                    fullWidth
                    onClick={() => navigate('/signup')}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* FAQ Section */}
      <Box sx={{ backgroundColor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" gutterBottom fontWeight={600} textAlign="center">
            Frequently Asked Questions
          </Typography>
          
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {faqs.map((faq, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" component="h3" gutterBottom fontWeight={600}>
                      {faq.question}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {faq.answer}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h3" component="h2" gutterBottom fontWeight={600}>
          Ready to Get Started?
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Start with our free plan and scale as you grow
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/signup')}
        >
          Start Free Trial
        </Button>
      </Container>
    </Box>
  );
};

export default PricingPage;