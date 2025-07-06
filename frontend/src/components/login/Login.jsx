import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { checkAuth } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';
import './login.css';
import apiCalls from '../../api/apiCalls';
import { notification } from 'antd';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate(); 
    const handleLogin = async () => {
    try {
        // await axios.post('/auth/login', { email, password });
        const message = await apiCalls.userLogin({ email, password })
        console.log(message?.data?.message)
        dispatch(checkAuth()); // update Redux state
          notification.info({
          message: "Info",
          description: message?.data?.message,
          duration: 5,
          });
      navigate("/signup")
    } catch (error) {
      
          notification.error({
          message: "Error",
          description: error?.message,
          duration: 5,
        });
    
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
