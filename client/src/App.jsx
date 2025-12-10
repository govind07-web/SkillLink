import React, { useEffect } from 'react'
import Home from './Pages/Home'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import About from './Pages/About'
import JobCategory from './Pages/JobCategory'
import Contact from './Pages/Contact'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import AdminDashboard from './Admin/AdminDashboard.JSX'
import Customers from './Admin/Customers'
import Jobseekers from './Admin/Jobseekers'
import News from './Admin/News'
import Enquiries from './Admin/Enquiries'
import CustDashboard from './Customer/CustDashboard'
import Jobs from './Customer/Jobs'
import Messages from './Customer/Messages'
import Profile from './Customer/Profile'
import JobDashboard from './JobProvider/JobDashboard'
import JobProviderJobs from './JobProvider/JobProviderJobs'
import JobProviderApplicants from './JobProvider/JobProviderApplicants'
import JobProviderProfile from './JobProvider/JobProviderProfile'
import JobProviderApplicantView from './JobProvider/JobProviderApplicantView'
import Adjobs from './Admin/Adjobs'
import CustomerEnquiry from './JobProvider/CustomerEnquiry'
import CustNews from './Customer/CustNews'

const App = () => {
  return (
    <div className='container-fluid'>
      <Router>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/About' element={<About/>} />
          <Route path='/Category' element={<JobCategory/>} />
          <Route path='/Contact' element={<Contact/>} />
          <Route path='/Signup' element={<Signup/>} />
          <Route path='/Signin' element={<Login/>} />

          {/* Admin  */}
          <Route path='/admin' element={<AdminDashboard/>} />
          <Route path='/admin/jobs' element={<Adjobs/>} />
          <Route path='/admin/customers' element={<Customers/>} />
          <Route path='/admin/jobseekers' element={<Jobseekers/>} />
          <Route path='/admin/news' element={<News/>} />
          <Route path='/admin/enquiries' element={<Enquiries/>} />

          {/* Customer  */}
          <Route path='/labour' element={<CustDashboard />} /> 
          <Route path='/labour/news' element={<CustNews />} /> 
          <Route path='/labour/jobs' element={<Jobs />} /> 
          <Route path='/labour/messages' element={<Messages />} /> 
          <Route path='/labour/profile' element={<Profile />} /> 

          {/* JobProvider  */}
          <Route path='/jobprovider' element={<JobDashboard/>} />
          <Route path='/jobprovider/enquiry' element={<CustomerEnquiry/>} />
          <Route path='/jobprovider/jobs' element={<JobProviderJobs/>} />
          <Route path='/jobprovider/applicants' element={<JobProviderApplicants/>} />
          <Route path='/jobprovider/profile' element={<JobProviderProfile/>} />
          <Route path='/jobprovider/applicants/view/:id' element={<JobProviderApplicantView/>} />

        </Routes>
      </Router>
      
    </div>
  )
}

export default App
