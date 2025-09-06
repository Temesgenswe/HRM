import { Lock } from 'lucide-react';

const SettingsPage = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 mx-auto">
        <h1 className="text-3xl font-bold text-[#03522D]">Change Password</h1>
      </div>

      {/* Password Update Form */}
      <div className="w-[70%] mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-[#F3D38E] p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-[#03522D]">Update Your Password</h2>
          </div>

          <form className="space-y-6">
            {/* Current Password */}
            <div>
              <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-2">
                Current Password
              </label>
              <input
                type="password"
                id="currentPassword"
                placeholder="please enter email address"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#03522D] focus:border-transparent transition-colors"
              />
            </div>

            {/* New Password */}
            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-2">
                New Password
              </label>
              <input
                type="password"
                id="newPassword"
                placeholder="please enter password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#03522D] focus:border-transparent transition-colors"
              />
            </div>

            {/* Confirm New Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                placeholder="please enter password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#03522D] focus:border-transparent transition-colors"
              />
            </div>

            {/* Change Password Button */}
            <button
              type="submit"
              className="bg-[#F3D38E] text-[#03522D] px-64 py-3 rounded-full font-medium hover:bg-[#E8C97A] transition-colors flex items-center gap-2 mx-auto"
            >
              <Lock size={20} />
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

