'use client';

import { useAuth } from '@/lib/auth-context';
import { Navbar } from '@/components/navbar';
import { PrescriptionCard } from '@/components/prescription-card';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { mockPrescriptions } from '@/lib/mockData';

export default function DashboardPage() {
  const { user } = useAuth();
  const recentPrescriptions = mockPrescriptions.slice(0, 3);

  return (
    <>
      <Navbar title="Dashboard" />
      <div className="flex-1 overflow-auto">
        <div className="p-8 space-y-8">
          {/* Welcome Section */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">
              Welcome back, {user?.name?.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage your prescriptions and stay on top of your medication schedule
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Total Prescriptions</p>
                <p className="text-4xl font-bold text-foreground">{mockPrescriptions.length}</p>
                <p className="text-xs text-muted-foreground pt-2">
                  {mockPrescriptions.filter((p) => p.riskLevel === 'high').length} high-risk
                </p>
              </div>
            </Card>

            <Card className="p-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Active Medicines</p>
                <p className="text-4xl font-bold text-foreground">
                  {mockPrescriptions.reduce((acc, p) => acc + p.medicines.length, 0)}
                </p>
                <p className="text-xs text-muted-foreground pt-2">Across all prescriptions</p>
              </div>
            </Card>

            <Card className="p-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Health Score</p>
                <p className="text-4xl font-bold text-accent">92%</p>
                <p className="text-xs text-muted-foreground pt-2">All checks passed</p>
              </div>
            </Card>
          </div>

          {/* Recent Prescriptions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Recent Prescriptions</h2>
              <Button asChild variant="outline">
                <Link href="/prescriptions/history">View All</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPrescriptions.map((prescription) => (
                <PrescriptionCard
                  key={prescription.id}
                  prescription={prescription}
                  href={`/prescriptions/${prescription.id}`}
                />
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button asChild className="h-16 text-base">
                <Link href="/prescriptions/upload">📤 Upload New Prescription</Link>
              </Button>
              <Button asChild className="h-16 text-base" variant="outline">
                <Link href="/reminders">🔔 Manage Reminders</Link>
              </Button>
              <Button asChild className="h-16 text-base" variant="outline">
                <Link href="/ask-ai">💬 Ask AI Questions</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
