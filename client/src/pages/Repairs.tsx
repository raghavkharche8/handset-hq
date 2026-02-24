import { motion } from "framer-motion";
import { useStore } from "@/store/mock-store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Wrench, CheckCircle2, Timer, AlertCircle } from "lucide-react";

export function Repairs() {
  const { repairs, devices, users } = useStore();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge className="bg-[#16A34A]/20 text-[#16A34A] border-[#16A34A]/30 flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3" /> Completed</Badge>;
      case 'In Progress':
        return <Badge className="bg-[#2563EB]/20 text-[#2563EB] border-[#2563EB]/30 flex items-center gap-1.5"><Timer className="w-3 h-3" /> In Progress</Badge>;
      default:
        return <Badge className="bg-[#6B7280]/20 text-[#6B7280] border-[#6B7280]/30 flex items-center gap-1.5"><AlertCircle className="w-3 h-3" /> Pending</Badge>;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.15 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">Repairs Tracking</h1>
          <p className="text-sm text-[#6B7280] mt-1">Manage and update device repair status</p>
        </div>
      </div>

      <div className="bg-[#141414] border border-[#262626] rounded-xl overflow-hidden">
        <Table>
          <TableHeader className="bg-[#0A0A0A]">
            <TableRow className="border-[#262626] hover:bg-transparent">
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Device</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Issue</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Status</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Assigned To</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Total Cost</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Timeline</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {repairs.map((repair, index) => {
              const device = devices.find(d => d.id === repair.deviceId);
              const assignee = users.find(u => u.id === repair.assignedToId);
              return (
                <motion.tr 
                  key={repair.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-[#262626] hover:bg-[#1A1A1A] transition-colors"
                >
                  <TableCell className="text-sm text-white font-medium">
                    <div className="flex flex-col">
                      <span>{device ? `${device.brand} ${device.model}` : 'Unknown'}</span>
                      <span className="text-xs text-[#6B7280]">{device?.imei}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-white">{repair.issue}</TableCell>
                  <TableCell>{getStatusBadge(repair.status)}</TableCell>
                  <TableCell className="text-sm text-white">
                    {assignee ? (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#0A0A0A] border border-[#262626] flex items-center justify-center text-[10px] font-bold">
                          {assignee.name.charAt(0)}
                        </div>
                        {assignee.name}
                      </div>
                    ) : (
                      <span className="text-[#6B7280]">Unassigned</span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-white font-semibold">₹{repair.totalCost.toLocaleString()}</TableCell>
                  <TableCell className="text-sm text-[#6B7280]">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs">Started: {repair.startedAt ? format(new Date(repair.startedAt), 'MMM dd') : 'N/A'}</span>
                      {repair.completedAt && (
                        <span className="text-xs text-[#16A34A]">Done: {format(new Date(repair.completedAt), 'MMM dd')}</span>
                      )}
                    </div>
                  </TableCell>
                </motion.tr>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}
