'use client';

import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Phone,
  Hospital,
  Ambulance,
  Map,
  Loader2,
  MapPin,
} from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';
import { findHospitalsAction } from '@/app/actions';
import type { FindHospitalsOutput } from '@/ai/flows/find-hospitals';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function EmergencyResources() {
  const [hospitals, setHospitals] = useState<FindHospitalsOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [locationError, setLocationError] = useState<string | null>(null);
  const { toast } = useToast();

  const requestLocationAndFetchHospitals = () => {
    setLocationError(null);
    setLoading(true);
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const { data, error } = await findHospitalsAction(latitude, longitude);
        if (error) {
          toast({
            variant: 'destructive',
            title: 'Error finding hospitals',
            description: error,
          });
        } else {
          setHospitals(data);
        }
        setLoading(false);
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('You denied the request for Geolocation.');
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError('Location information is unavailable.');
            break;
          case error.TIMEOUT:
            setLocationError('The request to get user location timed out.');
            break;
          default:
            setLocationError('An unknown error occurred.');
            break;
        }
        setLoading(false);
      }
    );
  };

  useEffect(() => {
    requestLocationAndFetchHospitals();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="text-primary" />
            Emergency Contacts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center justify-between">
              <span className="font-medium">National Emergency Number:</span>
              <span className="font-mono text-primary">911</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-medium">Suicide & Crisis Lifeline:</span>
              <span className="font-mono text-primary">988</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-medium">Poison Control:</span>
              <span className="font-mono text-primary">1-800-222-1222</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hospital className="text-primary" />
            Nearby Hospitals
          </CardTitle>
          <CardDescription>
            Hospitals near your current location.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center">
              <Loader2 className="mr-2 h-6 w-6 animate-spin" />
              <span>Finding nearby hospitals...</span>
            </div>
          ) : locationError ? (
            <div className="text-center text-sm text-destructive">
              <p>{locationError}</p>
              <Button
                variant="link"
                className="mt-2"
                onClick={requestLocationAndFetchHospitals}
              >
                <MapPin className="mr-2 h-4 w-4" />
                Allow Location Access
              </Button>
            </div>
          ) : (
            <Accordion type="single" collapsible className="w-full">
              {hospitals?.hospitals.map((hospital, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>
                    <div className="flex items-center gap-2 text-left">
                      <Hospital className="h-4 w-4 flex-shrink-0" />
                      <span className="font-semibold">{hospital.name}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 pl-2">
                      <p className="text-sm text-muted-foreground">
                        {hospital.address}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <Ambulance className="h-4 w-4 text-primary" />
                        <span>{hospital.ambulancePhone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <p className="text-sm">~{hospital.distance} away</p>
                      </div>
                      <Button asChild variant="outline" size="sm">
                        <Link
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            `${hospital.name}, ${hospital.address}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Map className="mr-2 h-4 w-4" />
                          View on Map
                        </Link>
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
