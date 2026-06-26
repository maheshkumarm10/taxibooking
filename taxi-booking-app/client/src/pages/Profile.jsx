import { useAuth } from "../context/AuthContext";
import { FiUser, FiMail, FiPhone, FiShield } from "react-icons/fi";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiUser className="text-3xl text-yellow-600" />
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <FiUser className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Name</p>
              <p className="font-medium text-gray-900">{user?.name || "—"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <FiMail className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="font-medium text-gray-900">{user?.email || "—"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <FiShield className="text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Role</p>
              <p className="font-medium text-gray-900 capitalize">{user?.role || "rider"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
