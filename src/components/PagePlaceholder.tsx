import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Construction } from 'lucide-react';

interface PagePlaceholderProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  features?: string[];
}

export function PagePlaceholder({ title, description, icon, features = [] }: PagePlaceholderProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            {icon}
            {title}
          </h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Construction className="h-5 w-5" />
            Coming Soon
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            This {title.toLowerCase()} module is currently under development and will include the following features:
          </p>
          
          {features.length > 0 && (
            <ul className="list-disc list-inside space-y-2 text-sm">
              {features.map((feature, index) => (
                <li key={index} className="text-muted-foreground">{feature}</li>
              ))}
            </ul>
          )}

          <div className="flex gap-2 pt-4">
            <Button disabled>Add New</Button>
            <Button variant="outline" disabled>Export Data</Button>
            <Button variant="outline" disabled>Generate Report</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}