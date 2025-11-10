import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function EmployeeExperienceDashboard() {
  const ticketByDept = [
    { department: "HR", tickets: 9 },
    { department: "Tech", tickets: 8 },
    { department: "Sales", tickets: 8 },
    { department: "Finance", tickets: 9 },
    { department: "Admin", tickets: 7 },
    { department: "Marketing", tickets: 4 },
    { department: "Operations", tickets: 5 }
  ];

  const sentimentData = [
    { name: "Frustrated", value: 17 },
    { name: "Neutral", value: 14 },
    { name: "Curious", value: 9 },
    { name: "Confused", value: 4 }
  ];

  const COLORS = ["#f87171", "#60a5fa", "#facc15", "#a78bfa"];

  const kpiData = [
    { metric: "Turnaround Time", before: 72, after: 48 },
    { metric: "Recurrence Rate", before: 100, after: 70 },
    { metric: "Employee NPS", before: 60, after: 70 }
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center mb-4">Employee Experience Command Centre</h1>
      <p className="text-center text-gray-500 mb-6">ABC Pharma – Helpdesk Insights Dashboard (Prototype by Namitha Suraboina)</p>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="flex justify-center space-x-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sentiment">Sentiment</TabsTrigger>
          <TabsTrigger value="kpi">KPI Impact</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle>Tickets by Department</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={ticketByDept}>
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="tickets" fill="#60a5fa" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sentiment">
          <Card>
            <CardHeader>
              <CardTitle>Sentiment Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={sentimentData} dataKey="value" nameKey="name" outerRadius={120} label>
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kpi">
          <Card>
            <CardHeader>
              <CardTitle>KPI Impact (Before vs After Interventions)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={kpiData}>
                  <XAxis dataKey="metric" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="before" fill="#f87171" name="Before" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="after" fill="#34d399" name="After" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
