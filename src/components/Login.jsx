import { useNavigate } from "react-router-dom";
import { Typography,TextField, Button,Box } from '@mui/material';
import Paper from '@mui/material/Paper';
import { useState } from 'react';
import axios from "axios";

export  default function Login(){
    const [value, setValue] = useState({
        email: '',
        password: ''
    });
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setValue((prev)=>({
            ...prev,
            [name]:value
        }));
    }

const handleLogin = async () => {
  try {
    const response = await axios.post("http://localhost:3000/auth/login", value);
    console.log("Login successful:", response.data);
    const token = response.data.access_token;
    localStorage.setItem("token", token);
  } catch (error) {
    console.error("Login failed:", error);
  }
};

    const navigate = useNavigate();
    return (
        <Paper elevation={20} sx={{ padding: 4, maxWidth: 400, margin: 'auto' }}>
            <Typography variant="h5" align="center">Login</Typography>
            <TextField
                label="Email"
                variant="outlined"
                name="email"
                value={value.email}
                onChange={handleChange}
                sx={{ marginTop: 2, marginBottom: 2, width: '100%' }}
                required
            />
            <TextField
                label="Password"
                variant="outlined"
                name="password"
                onChange={handleChange}
                value={value.password}
                sx={{ marginTop: 2, marginBottom: 2, width: '100%' }}
                type="password"
                required
            />
            <Button variant="contained" onClick={handleLogin} color="primary" fullWidth>
                Login
            </Button>
            <Box textAlign="center" sx={{ mt: 3 }}>
                <Typography variant="body2" gutterBottom>
                    Don't have an account?
                </Typography>
                <Button
                    variant="text"
                    color="secondary"
                    size="small"
                    onClick={() => navigate("/")}
                >
                    Sign Up
                </Button>
            </Box>
        </Paper>
    )
} 