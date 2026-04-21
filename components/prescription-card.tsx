'use client';

import Link from 'next/link';
import { Prescription } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RiskBadge } from './risk-badge';

interface PrescriptionCardProps {
  prescription: Prescription;
  href?: string;
}

export function PrescriptionCard({ prescription, href }: PrescriptionCardProps) {
  const formattedDate = new Date(prescription.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const content = (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Dr. {prescription.doctorName}
          </h3>
          <p className="text-sm text-muted-foreground">{prescription.hospitalName}</p>
        </div>
        <RiskBadge level={prescription.riskLevel} />
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
        <span>📅 {formattedDate}</span>
        <span>💊 {prescription.medicines.length} medicine(s)</span>
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium text-foreground mb-2">Medicines:</p>
        <ul className="space-y-1">
          {prescription.medicines.slice(0, 3).map((medicine, index) => (
            <li key={index} className="text-sm text-muted-foreground">
              • {medicine.name} ({medicine.dosage})
            </li>
          ))}
          {prescription.medicines.length > 3 && (
            <li className="text-sm text-accent font-medium">
              +{prescription.medicines.length - 3} more
            </li>
          )}
        </ul>
      </div>

      {href && (
        <Button asChild className="w-full" variant="outline">
          <Link href={href}>View Details</Link>
        </Button>
      )}
    </Card>
  );

  if (href) {
    return content;
  }

  return content;
}
