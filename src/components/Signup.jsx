import { Typography,TextField, Button,Box } from '@mui/material';
import Paper from '@mui/material/Paper';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';


export default function Signup() {
    const navigate = useNavigate();
    const [value,setValue]=useState({
        name: '',
        email: '',
        password: ''
    });

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log("hiiiiiiiii",name,"rrrrrrrrrrrrr",value);
    
    setValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

const handleSubmit = async () => {
  try {
    const response = await axios.post("http://localhost:3000/users", value);
    console.log("User registered:", response.data);
    navigate("/login");
  } catch (error) {
    console.error("Error:", error);
  }
};


  return (
    <Paper elevation={20} sx={{ padding: 4, maxWidth: 400, margin: 'auto' }}>
         <Typography variant="h5" align="center">Register</Typography>
             <TextField
          label="Username"
          variant="outlined"
          value={value.name}
          onChange={handleChange}
          name="name"
          sx={{ marginTop: 2, marginBottom: 2, width: '100%' }}
          required
        />
        <TextField
        label="Email"
        variant="outlined"
        value={value.email}
        onChange={handleChange}
        name='email'
         sx={{ marginTop: 2, marginBottom: 2, width: '100%' }}
        required
      />
      <TextField
        label="Password"
        variant="outlined"
        value={value.password}
        onChange={handleChange}
        name='password'
         sx={{ marginTop: 2, marginBottom: 2, width: '100%' }}
        type="password"
        required
      />
      <Button variant="contained" color="primary" fullWidth onClick={handleSubmit}>
        Sign Up
      </Button>
         <Box textAlign="center" sx={{ mt: 3 }}>
        <Typography variant="body2" gutterBottom>
          Already a user?
        </Typography>
        <Button 
          variant="text" 
          color="secondary"
          size="small"
          onClick={()=>navigate("/login")}
        >
          Login
        </Button>
      </Box>
    </Paper>

  );
}
