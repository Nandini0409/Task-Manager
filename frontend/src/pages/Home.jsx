import { useNavigate } from 'react-router-dom';
import Header from '../components/Header'

function Home() {
  const navigate = useNavigate()
  const onClickSignup = () => {
    navigate('/signup')
  }

  const onClickLogin = () => {
    navigate('/login')
  }

  return (
    <div className='min-h-screen p-2 bg-[#bfceebbe]'>
      <Header />
      <div className='grid grid-cols-2 pt-2 h-full'>
        <div>
          <img src="/illustration.png" alt="productivity-illustration" width="650px" />
        </div>
        <div className='flex flex-col text-center my-16 h-full items-center bg-[#ffffff]'>
          <div className='pt-6'>
            <h1 className='text-6xl leading-none text-primaryText tracking-tight '>Think, plan and track</h1>
            <h1 className='text-6xl text-secondaryText tracking-tight leading-none'>all in one place</h1>
          </div>
          <p className=' text-secondaryText pt-2 pb-6'>Turn chaos into clarity-one task at a time.</p>
          <div className='flex flex-row gap-24 shadow-2xl p-16 rounded-sm'>
            <div>
              <p className='text-secondaryText'>Create an account</p>
              <button onClick={onClickSignup} className='text-[#ffffff] bg-[coral] rounded-full w-32 text-lg py-1'>Sign up</button>
            </div>
            <div>
              <p className='text-secondaryText'>already have an account? login</p>
              <button onClick={onClickLogin} className='text-[white] bg-[coral] rounded-full w-32 text-lg py-1'>Login</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;



