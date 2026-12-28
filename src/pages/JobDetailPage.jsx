import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getJobById } from '../services/jobService';
import { applyForJob, getUserApplication } from '../services/applicationService';
import { FaBriefcase, FaBuilding, FaCalendar, FaMapMarkerAlt, FaMoneyBillWave, FaUser } from 'react-icons/fa';

const JobDetailPage = () => {
  const {id} =useParams();
  const navigate = useNavigate();
  const [loading,setLoading]=useState(true);
  const [job,setJob]=useState(null);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  

  const fetchJob=async()=>{
    try{
      setLoading(true);

      const data=await getJobById(id);

      setJob(data);

    }catch(err){
      toast.error("Failed to fetch job details")
    }finally{
      setLoading(false);
    }
  }

  useEffect(()=>{
    fetchJob();
  },[id])

  useEffect(() => {
  const checkApplication = async () => {
    // Reset the status whenever the job changes
    setApplied(false);

    const storedUser = localStorage.getItem("user");

    if (!storedUser || !job?.id) return;

    try {
      const user = JSON.parse(storedUser);

      if (!user.id) return;

      const existingApplication = await getUserApplication(
        user.id,
        job.id
      );

      setApplied(Boolean(existingApplication));

    } catch (error) {
      console.error("Error checking application:", error);
      toast.error("Could not check application status");
    }
  };
  checkApplication();
  },[job?.id]);

// Added handleApply 
const handleApply = async () => {
    const storedUser = localStorage.getItem("user");

    if (!job) {
      toast.error("Job details are not available");
      return;
    }

    if (!storedUser) {
      toast.info("Please login to apply for this job");
      navigate("/login");
      return;
    }

    try {
      const user = JSON.parse(storedUser);

      if (user.role !== "jobseeker") {
        toast.error("Only job seekers can apply for jobs");
        return;
      }

      if (!user.id) {
        toast.error("User information is incomplete. Please login again.");
        return;
      }

      setApplying(true);

      const applicationData = {
        userId: String(user.id),
        userName: user.name,
        userEmail: user.email,
        jobId: String(job.id),
        jobTitle: job.title,
        company: job.company,
        appliedDate: new Date().toISOString(),
        status: "Applied"
      };

      const result = await applyForJob(applicationData);

      if (result.alreadyApplied) {
        setApplied(true);
        toast.info("You have already applied for this job");
        return;
      }

      setApplied(true);
      toast.success("Application submitted successfully!");

    } catch (error) {
      toast.error("Failed to submit application");
      console.error(error);
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-50 py-8 '>
      <div className='container mx-auto px-4 max-w-5xl'>
        {/* Job Header */}
        <div className='bg-white rounded-lg shadow-md p-8 mb-6'>
          <div className='flex items-start gap-6'>
            {job?.companyLogo && (
              <img 
              src={job.companyLogo} 
                  alt={job.company} 
                   className="w-24 h-24 rounded-lg object-cover"/>
            )}
            <div className='flex-1'>
              <h1 className='text-3xl font-bold text-gray-900 mb-2'>{job?.title}</h1>
              <p className='text-xl text-gray-600 mb-4 flex items-center gap-2'>
                <FaBuilding />
                {job?.company}
              </p>
              <div className='flex flex-wrap gap-4 text-gray-600 mb-4'>
                <div className='flex items-center gap-2'>
                  <FaMapMarkerAlt/>
                  <span>{job?.location}</span>
                </div>
                <div className='flex items-center gap-2'>
                  <FaBriefcase/>
                  <span>{job?.experience}</span>
                </div>
                <div className='flex items-center gap-2'>
                  <FaMoneyBillWave/>
                  <span>{job?.salaryMin}-{job?.salaryMax}</span>
                </div>
                <div className='flex items-center gap-2'>
                  <FaCalendar/>
                  <span>{new Date(job?.postedDate).toLocaleDateString()}</span>
                </div>
              </div>
              <div className='flex flex-wrap gap-2'>
                <span className='px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium'>{job?.type}</span>
                <span className='px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium'>{job?.workMode}</span>
              </div>
            </div>
            {/* Apply Button */}
            <button  type="button" onClick={handleApply} disabled={applying || applied || !job} className={`text-white rounded-lg px-8 py-3 transition-colors font-medium ${applied? "bg-green-500 cursor-not-allowed"
             : applying? "bg-gray-400 cursor-not-allowed": "bg-blue-500 hover:bg-blue-600"}`}>{applying? "Applying...": applied? "Applied": "Apply Now"}</button>
          </div>
        </div>
        {/* job details */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          <div className='lg:col-span-2 space-y-6'>
            {/* Description */}
            <div className='bg-white rounded-lg shadow-md p-6'>
              <h2 className='text-xl font-bold mb-4'>
                Job Description
              </h2>
              <p className='whitespace-pre-line text-gray-700'>{job?.description}</p>
            </div>
            {/* Job Requirements */}
            {job?.requirement && (
              <div className='bg-white rounded-lg shadow-md p-6'>
                <h2 className='text-xl font-bold mb-4'>Requirements</h2>
                <ul className='list-disc list-inside text-gray-700'>
                  {job?.requirement.map((req,index)=>(
                    <li key={[index]}>{req}</li>
                  ))}
                </ul>
              </div>
            )}
            {/* Responsiblities */}
            {job?.responsibilities && (
              <div className='bg-white rounded-lg shadow-md p-6'>
                <h2 className='text-xl font-bold mb-4'>Responsibilities</h2>
                <ul className='list-disc list-inside text-gray-700'>
                  {job?.responsibilities.map((req,index)=>(
                    <li key={[index]}>{req}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {/* Sidebar */}
          <div className='space-y-6'>
            {/* skills */}
            {job?.skills && (
              <div className='bg-white rounded-lg shadow-md p-6'>
                <h2 className='text-xl font-bold mb-4'>Required Skills</h2>
                <div className='flex flex-wrap gap-2'>
                  {job.skills.map((skill, index)=>(
                    <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </div>
            )}
            {/* company Info */}
            <div className='bg-white rounded-lg  shadow-md p-6'>
              <h2 className='text-xl font-bold mb-4'>{job?.company}</h2>
              <p className='text-gray-700'>{job?.description}</p>
              {job?.companySize && (
                <div className='flex items-center gap-2 text-gray-600 text-medium mt-4'>
                  <FaUser/>
                  <p className='text-gray-600'>Company Size: {job?.companySize}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
    
  )
}

export default JobDetailPage
