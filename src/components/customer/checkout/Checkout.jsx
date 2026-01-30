import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useLocation } from 'react-router-dom';
import DeliveryAddressForm from './DeliveryAddressForm';
import OrderSummary from './OrderSummary';

const steps = ['login', 'Delivery Address', 'Order Summary',"Payment"];

export default function Checkout() {
  const [activeStep, setActiveStep] = React.useState(0); 
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const step = searchParams.get('step');
 

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  }; 
 

  return (
    <div className='mx-5 lg:mx-20 mt-10'>
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={step}>
        {steps.map((label) => {
          const stepProps = {};
          const labelProps = {}; 
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      <React.Fragment> 
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 5 }}>
            <Button
              color="inherit"
              disabled={step === 0}
              onClick={handleBack}
              sx={{ mr: 1,mb:2 }}
            >
              Back
            </Button> 
          </Box>
          {step == 2 ? <DeliveryAddressForm/> : <OrderSummary/>}
        </React.Fragment>
    </Box>
    </div>
  );
}
