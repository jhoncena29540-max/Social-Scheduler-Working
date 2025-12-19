import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { GlassCard, GlassInput, GlassButton } from '../../components/ui/Glass';
import { UserProfile } from '../../types';

interface SettingsProps {
  user: any;
  profile: UserProfile | null;
}

const ProfileSettings: React.FC<SettingsProps> = ({ user, profile }) => {
  const [name, setName] = useState(profile?.name || '');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleUpdate = async () => {
    setLoading(true);
    setMsg('');
    
    // Update Auth meta data (simplest way without a dedicated public users table trigger setup, 
    // although for the history we are relying on auth.uid())
    const { error } = await supabase.auth.updateUser({
      data: { full_name: name }
    });

    if (error) {
      setMsg('Error updating profile.');
    } else {
      setMsg('Profile updated successfully!');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <GlassCard className="p-8">
        <h3 className="text-xl font-bold text-white mb-6">Profile Settings</h3>
        
        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-3xl font-bold text-white">
            {name.charAt(0) || user.email?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-white font-medium">{user.email}</p>
            <p className="text-sm text-gray-400">Member since {new Date(user.created_at).getFullYear()}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
            <GlassInput 
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="pt-4">
            <GlassButton onClick={handleUpdate} disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </GlassButton>
          </div>

          {msg && (
            <p className={`text-sm ${msg.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>
              {msg}
            </p>
          )}
        </div>
      </GlassCard>
    </div>
  );
};

export default ProfileSettings;