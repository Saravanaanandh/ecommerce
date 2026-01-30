import Grid from '@mui/material/Grid'
import React from 'react'
import AddressCard from './AddressCard'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'

const DeliveryAddressForm = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget); 
        console.log({
          firstname: data.get('firstname'),
          lastname: data.get('lastname'),       
            address: data.get('address'),
            city: data.get('city'),
            state: data.get('state'),
            zip: data.get('zip'),
            phonenumber: data.get('phonenumber'),
        });
      }

  return (
    <div className='mt-10'>
        <Grid container spacing={4}>
            <Grid item size={{xs:12, lg:5}} className="h-[30.5rem] overflow-y-scroll border rounded-lg shadow-md shadow-gray-500">
                <div className='p-5 px-7 '> 
                    <AddressCard/>
                    <Button variant="contained" fullWidth sx={{bgcolor:"#eac003",color:"black", px:10,py:1,fontWeight:"bold"}}>
                        Deliver Here
                    </Button>
                </div>
            </Grid> 
            <Grid item size={{xs:12, lg:7}}>
                <Box className="border shadow-md rounded-lg p-5 shadow-gray-400">
                    <form onSubmit={handleSubmit}> 
                        <Grid container spacing={3}>
                            <Grid item size={{xs:12, sm:6}}>
                                <TextField
                                    fullWidth
                                    id="firstname"
                                    name="firstname"
                                    label="First Name"
                                    required
                                    autoComplete='given-name'
                                /> 
                            </Grid> 
                            <Grid item size={{xs:12, sm:6}}>
                                <TextField
                                    fullWidth
                                    id="lastname"
                                    name="lastname"
                                    label="Last Name"
                                    required
                                    autoComplete='given-name'
                                /> 
                            </Grid> 
                        
                            <Grid item size={{xs:12}}>
                                <TextField
                                    fullWidth
                                    id="address"
                                    name="address"
                                    label="Address"
                                    multiline
                                    rows={5} 
                                    required 
                                    autoComplete='given-name'
                                />
                            </Grid> 
                            <Grid item size={{xs:12, sm:6}}>
                                <TextField
                                    fullWidth
                                    id="city"
                                    name="city"
                                    label="City"
                                    required
                                    autoComplete='given-name'
                                /> 
                            </Grid> 
                            <Grid item size={{xs:12, sm:6}}>
                                <TextField
                                    fullWidth
                                    id="state"
                                    name="state"
                                    label="State"
                                    required
                                    autoComplete='given-name'
                                /> 
                            </Grid>   
                            <Grid item size={{xs:12, sm:6}}>
                                <TextField
                                    fullWidth
                                    id="zip"
                                    name="zip"
                                    label="Zip / postal Code"
                                    required
                                    autoComplete='shipping postal-code'
                                /> 
                            </Grid> 
                            <Grid item size={{xs:12, sm:6}}>
                                <TextField
                                    fullWidth
                                    id="phonenumber"
                                    name="phonenumber"
                                    label="Phone Number"
                                    required
                                    autoComplete='given-name'
                                /> 
                            </Grid>  
                            <Grid item size={{xs:12}}>
                                <Button variant="contained" fullWidth sx={{bgcolor:"purple",color:"white", fontSize:"1.2rem", px:10,py:1.5,fontWeight:"bold", mt:5,borderRadius:"5px"}} type='submit'>
                                    Deliver Here
                                </Button> 
                            </Grid>
                        </Grid>  
                    </form>
                </Box>
            </Grid>
        </Grid>
    </div>
  )
}

export default DeliveryAddressForm