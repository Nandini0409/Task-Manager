import axios from 'axios';
import Header from '../components/Header';
import {useState} from 'react';
import { useNavigate } from 'react-router-dom';


function Signup() {
  const navigate = useNavigate()
  const [userinfo, setUserinfo] = useState({name : '', email : '', password : '' })
  const postData = (e)=>{
    e.preventDefault();
    console.log('i was called')
    const request = axios.post('http://localhost:5050/signup', userinfo)
    request.then((response)=>{
      if(response.status === 200){
        navigate('/dashboard')
      }
    })
    request.catch((e) => console.log(e.response.data))
  }
  return (
    <div>
      <Header />
      <div className='flex flex-row min-w-screen'>
      <section>
        <img src='../../onlyLogo.svg'/>
      </section>
      <section>
        <form onSubmit={postData}>
          <div>
            <label htmlFor="name">Name</label>
            <input className='border-black border m-6 rounded-md p-1' id="name" type="text" onChange={(e)=>setUserinfo({...userinfo , name : e.target.value})}/>
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input className='border-black border m-6 rounded-md p-1' id="email" type="email" onChange={(e)=>setUserinfo({...userinfo, email : e.target.value})}/>
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input className='border-black border m-6 rounded-md p-1' id="password" type="password"  onChange={(e)=>setUserinfo({...userinfo, password : e.target.value})}/>
          </div>
          <button type='submit' className='border-black border m-6 rounded-md p-1'>Create Account</button>
        </form>
      </section>
      </div>
    </div>
  )
}

export default Signup;