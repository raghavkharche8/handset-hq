import { motion } from "framer-motion";
import { useStore } from "@/store/mock-store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { UserPlus, Shield, UserCheck, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Employees() {
  const { users } = useStore();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.15 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">Employee Management</h1>
          <p className="text-sm text-[#6B7280] mt-1">Manage team access and view activity</p>
        </div>
        <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white gap-2">
          <UserPlus className="w-4 h-4" /> Add Employee
        </Button>
      </div>

      <div className="bg-[#141414] border border-[#262626] rounded-xl overflow-hidden">
        <Table>
          <TableHeader className="bg-[#0A0A0A]">
            <TableRow className="border-[#262626] hover:bg-transparent">
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Employee</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Role</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Status</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">User ID</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Last Active</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user, index) => (
              <motion.tr 
                key={user.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-[#262626] hover:bg-[#1A1A1A] transition-colors"
              >
                <TableCell className="text-sm text-white font-medium">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#0A0A0A] border border-[#262626] flex items-center justify-center text-xs font-bold">
                      {user.name.charAt(0)}
                    </div>
                    {user.name}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm text-white">
                    {user.role === 'owner' ? (
                      <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 font-medium">
                        <Shield className="w-3 h-3 mr-1" /> Owner
                      </Badge>
                    ) : (
                      <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20 font-medium">
                        <UserCheck className="w-3 h-3 mr-1" /> Employee
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className="bg-[#16A34A]/20 text-[#16A34A] border-[#16A34A]/30">Active</Badge>
                </TableCell>
                <TableCell className="text-sm font-mono text-[#6B7280]">{user.userId}</TableCell>
                <TableCell className="text-sm text-[#6B7280]">
                  <div className="flex items-center gap-1.5">
                    <Activity className="w-3 h-3 text-[#16A34A]" />
                    {user.lastActive ? format(new Date(user.lastActive), 'MMM dd, HH:mm') : 'Never'}
                  </div>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}
