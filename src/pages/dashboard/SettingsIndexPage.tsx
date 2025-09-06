import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SettingsIndexPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to change password page by default
    navigate('/dashboard/settings/change-password', { replace: true });
  }, [navigate]);

  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#03522D] mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting to settings...</p>
      </div>
    </div>
  );
};

export default SettingsIndexPage;
