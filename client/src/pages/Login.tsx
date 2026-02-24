import { useState } from "react";
import { useLocation } from "wouter";
import { useStore } from "@/store/mock-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Store, UserCircle, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export function Login() {
  const [, setLocation] = useLocation();
  const { login } = useStore();
  const [role, setRole] = useState<'owner' | 'employee'>('owner');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login based on role selection
    if (role === 'owner') {
      login('owner');
      setLocation('/owner/dashboard');
    } else {
      login('emp1');
      setLocation('/employee/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a1a1a] via-[#0A0A0A] to-[#0A0A0A] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="sm:mx-auto sm:w-full sm:max-w-md relative z-10"
      >
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-[#141414] border border-[#262626] rounded-xl flex items-center justify-center">
            <Store className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <h2 className="text-center text-3xl font-bold tracking-tight text-white mb-2">
          HandsetHQ
        </h2>
        <p className="text-center text-sm text-[#6B7280]">
          Premium Store Management
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10"
      >
        <div className="bg-[#141414] border border-[#262626] py-8 px-4 shadow-xl sm:rounded-xl sm:px-10">
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setRole('owner')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-all ${role === 'owner' ? 'bg-blue-600/10 border-blue-600 text-blue-500' : 'bg-[#0A0A0A] border-[#262626] text-[#6B7280] hover:text-white'}`}
            >
              <Briefcase className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">Owner</span>
            </button>
            <button
              onClick={() => setRole('employee')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-all ${role === 'employee' ? 'bg-blue-600/10 border-blue-600 text-blue-500' : 'bg-[#0A0A0A] border-[#262626] text-[#6B7280] hover:text-white'}`}
            >
              <UserCircle className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">Employee</span>
            </button>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="pin" className="block text-sm font-medium text-[#6B7280]">
                Access PIN (Any PIN works for demo)
              </label>
              <div className="mt-2">
                <Input 
                  id="pin" 
                  name="pin" 
                  type="password" 
                  required 
                  defaultValue="1234"
                  className="bg-[#0A0A0A] border-[#262626] text-white focus-visible:ring-blue-600 h-12 text-center text-2xl tracking-[0.5em]"
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium text-lg">
              Sign In
            </Button>
          </form>
          
          <div className="mt-6 text-center text-xs text-[#6B7280]">
            Demo Environment: Select role and click Sign In.
          </div>
        </div>
      </motion.div>
    </div>
  );
}
