import { useStore } from "@/store/mock-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smartphone, DollarSign, Wrench, AlertTriangle, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export function Dashboard() {
  const { currentUser, devices, sales, repairs } = useStore();
  const isOwner = currentUser?.role === 'owner';

  const stats = {
    totalDevices: devices.filter(d => d.status === 'In Stock').length,
    staleDevices: devices.filter(d => d.status === 'In Stock' && d.daysInStock > 30).length,
    activeRepairs: repairs.filter(r => r.status !== 'Completed').length,
    monthlyRevenue: sales.reduce((acc, sale) => acc + sale.finalPrice, 0),
    totalProfit: sales.reduce((acc, sale) => {
      const device = devices.find(d => d.id === sale.deviceId);
      return acc + (sale.finalPrice - (device?.buyPrice || 0) - (device?.repairCost || 0));
    }, 0)
  };

  const recentActivity = [
    ...sales.map(s => ({ type: 'sale', date: s.date, title: `Sold device to ${s.buyerName}`, amount: `$${s.finalPrice}` })),
    ...repairs.map(r => ({ type: 'repair', date: r.startedAt || new Date(), title: `Started repair: ${r.issue}`, amount: `Est. $${r.totalCost}` })),
    ...devices.filter(d => d.status === 'In Stock').map(d => ({ type: 'intake', date: d.addedAt || new Date(), title: `Added ${d.brand} ${d.model}`, amount: isOwner ? `Cost $${d.buyPrice}` : '' }))
  ].sort((a, b) => b.date!.getTime() - a.date!.getTime()).slice(0, 5);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome back, {currentUser?.name}</h1>
        <p className="text-[#6B7280]">Here's what's happening at Sharma Mobile Store today.</p>
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <motion.div variants={itemVariants}>
          <Card className="surface-flat">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-[#6B7280]">In Stock</CardTitle>
              <Smartphone className="w-4 h-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.totalDevices}</div>
              <p className="text-xs text-[#6B7280] mt-1">Ready for sale</p>
            </CardContent>
          </Card>
        </motion.div>

        {isOwner && (
          <motion.div variants={itemVariants}>
            <Card className="surface-flat">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-[#6B7280]">Revenue (30d)</CardTitle>
                <DollarSign className="w-4 h-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">${stats.monthlyRevenue}</div>
                <p className="text-xs text-green-500 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" /> +12% from last month
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <motion.div variants={itemVariants}>
          <Card className="surface-flat">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-[#6B7280]">Active Repairs</CardTitle>
              <Wrench className="w-4 h-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.activeRepairs}</div>
              <p className="text-xs text-[#6B7280] mt-1">Pending or in progress</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className={`surface-flat ${stats.staleDevices > 0 ? 'border-orange-500/50 bg-orange-500/5' : ''}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className={`text-sm font-medium ${stats.staleDevices > 0 ? 'text-orange-400' : 'text-[#6B7280]'}`}>Stale Inventory</CardTitle>
              <AlertTriangle className={`w-4 h-4 ${stats.staleDevices > 0 ? 'text-orange-500' : 'text-[#6B7280]'}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${stats.staleDevices > 0 ? 'text-orange-400' : 'text-white'}`}>{stats.staleDevices}</div>
              <p className="text-xs text-[#6B7280] mt-1">&gt; 30 days in stock</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <motion.div variants={itemVariants}>
          <Card className="surface-flat h-full">
            <CardHeader>
              <CardTitle className="text-lg text-white">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-[#262626] pb-4 last:border-0 last:pb-0">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-white">{activity.title}</span>
                      <span className="text-xs text-[#6B7280]">{activity.date!.toLocaleDateString()}</span>
                    </div>
                    {activity.amount && (
                      <span className="text-sm font-semibold text-white">{activity.amount}</span>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
           <Card className="surface-flat h-full flex flex-col justify-center items-center p-8 text-center">
            <div className="w-16 h-16 bg-[#262626] rounded-full flex items-center justify-center mb-4">
              <Smartphone className="w-8 h-8 text-[#6B7280]" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Quick Actions</h3>
            <p className="text-sm text-[#6B7280] mb-6 max-w-xs">Need to process a new device or start a sale?</p>
            <div className="flex gap-4">
              <Link href={isOwner ? "/owner/intake" : "/employee/intake"} className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                New Intake
              </Link>
              <Link href={isOwner ? "/owner/sales" : "/employee/sales"} className="px-4 py-2 bg-[#262626] text-white rounded-md text-sm font-medium hover:bg-[#333333] transition-colors">
                New Sale
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
