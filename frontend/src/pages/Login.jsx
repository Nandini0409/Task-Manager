import Header from '../components/Header';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [userinfo, setUserinfo] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const postData = (e) => {
    e.preventDefault()
    const request = axios.post('http://localhost:5050/login', userinfo, {
      withCredentials: true
    })
    request.then((response) => {
      localStorage.setItem("id", response.data.id)
      const req = axios.get('http://localhost:5050/profile',{
        withCredentials : true
      })
      req.then((res)=>{
        if(res.status === 200){
          console.log(res)
          navigate('/dashboard')
        }
        else{
          console.log('You dont have an account yet click here to create an account')
        }
      })
    })
    request.catch((e) => { console.log(e) })
  }
  return (
    <div>
      <Header />
      <div className='flex flex-row min-w-screen'>
        <section>
          <img src='../../onlyLogo.svg' />
        </section>
        <section>
          <form onSubmit={postData}>
            <div>
              <label htmlFor="email">Email</label>
              <input className='border-black border m-6 rounded-md p-1' id="email" type="email" onChange={(e) => setUserinfo({ ...userinfo, email: e.target.value })} />
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input className='border-black border m-6 rounded-md p-1' id="password" type="password" onChange={(e) => setUserinfo({ ...userinfo, password: e.target.value })} />
            </div>
            <button type='submit' className='border-black border m-6 rounded-md p-1'>Login</button>
          </form>
        </section>
      </div>
    </div>

  )
}

export default Login;