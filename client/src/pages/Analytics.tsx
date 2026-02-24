import { useStore } from "@/store/mock-store";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export function Analytics() {
  const { sales, devices } = useStore();

  // Mock last 7 days revenue for chart
  const revenueData = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayStr = d.toLocaleDateString('en-US', { weekday: 'short' });
    // Randomize slightly based on real sales plus some noise for visual effect
    return { name: dayStr, total: Math.floor(Math.random() * 1500) + 300 };
  });

  const brandData = devices.reduce((acc, d) => {
    const existing = acc.find(x => x.name === d.brand);
    if (existing) existing.value++;
    else acc.push({ name: d.brand, value: 1 });
    return acc;
  }, [] as { name: string, value: number }[]);

  const COLORS = ['#2563EB', '#16A34A', '#D97706', '#DC2626', '#8B5CF6'];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white mb-2">Analytics</h1>
        <p className="text-sm text-[#6B7280]">Store performance and inventory breakdown.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="surface-flat col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-white font-medium">Revenue (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <XAxis dataKey="name" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip cursor={{ fill: '#262626' }} contentStyle={{ backgroundColor: '#141414', borderColor: '#262626', color: '#fff' }} />
                  <Bar dataKey="total" fill="#2563EB" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="surface-flat">
          <CardHeader>
            <CardTitle className="text-white font-medium">Inventory by Brand</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center items-center">
            <div className="h-[250px] w-full max-w-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={brandData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                    {brandData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#141414', borderColor: '#262626', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

         <Card className="surface-flat">
          <CardHeader>
            <CardTitle className="text-white font-medium">Key Performance Indicators</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-white">Sell-Through Rate</span>
                <span className="text-sm font-medium text-green-400">68%</span>
              </div>
              <div className="w-full bg-[#262626] rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '68%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-white">Repair Completion (48h)</span>
                <span className="text-sm font-medium text-blue-400">85%</span>
              </div>
              <div className="w-full bg-[#262626] rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
             <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-white">Profit Margin Avg</span>
                <span className="text-sm font-medium text-purple-400">32%</span>
              </div>
              <div className="w-full bg-[#262626] rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '32%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
