

import { assets, jobsApplied } from '../assets/assets';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Applications = () => {
  const [resumePreview, setResumePreview] = useState(assets.profile_upload_icon);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => setResumePreview(reader.result);
        reader.readAsDataURL(file);
      } else {
        setResumePreview(assets.profile_upload_icon);
        alert('Only image previews supported. File selected: ' + file.name);
      }
    }
  };

  const handleIconClick = () => fileInputRef.current.click();

  const handleSave = () => {
    if (!selectedFile) {
      alert('No file selected!');
      return;
    }
    console.log('Uploading file:', selectedFile.name);
    alert('Resume uploaded successfully: ' + selectedFile.name);
    // TODO: Send file to backend via FormData if needed
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'accepted':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <>
    <Navbar />
    <div className="min-h-screen px-4 py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">My Applications</h1>

        {/* Resume Upload */}
        <div className="flex items-center gap-4 mb-10">
          <img
            src={resumePreview}
            alt="Resume Upload"
            className="h-16 w-16 object-contain bg-gray-100 p-2 rounded-full cursor-pointer"
            onClick={handleIconClick}
          />
          <div>
            <p className="text-gray-700 font-semibold">Upload Resume</p>
            <div className="flex gap-2 mt-2">
              <button
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept=".pdf,.doc,.docx,image/*"
            />
          </div>
        </div>

        {/* Applications Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-left border border-gray-200">
            <thead className="bg-indigo-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-3 border-b">Company</th>
                <th className="px-4 py-3 border-b">Job Title</th>
                <th className="px-4 py-3 border-b">Location</th>
                <th className="px-4 py-3 border-b">Date</th>
                <th className="px-4 py-3 border-b">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-800">
              {jobsApplied.map((job, index) => (
                <tr key={index} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 border-b flex items-center gap-2">
                    <img src={job.logo} alt="Logo" className="h-6 w-6 object-contain" />
                    {job.company}
                  </td>
                  <td className="px-4 py-3 border-b">{job.title}</td>
                  <td className="px-4 py-3 border-b">{job.location}</td>
                  <td className="px-4 py-3 border-b">{job.date}</td>
                  <td className="px-4 py-3 border-b">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(job.status || '')}`}>
                      {job.status || 'N/A'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <Footer />
    
    </>
  );
};

export default Applications;

