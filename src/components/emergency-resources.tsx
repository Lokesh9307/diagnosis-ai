'use client';

import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Phone,
  Hospital,
  Ambulance,
  Map,
  Loader2,
  MapPin,
  ShieldAlert,
  Flame,
  PersonStanding,
  HeartPulse,
} from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';
import { findHospitalsAction } from '@/app/actions';
import type { FindHospitalsOutput, Hospital } from '@/ai/flows/find-hospitals';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const INITIAL_DISPLAY_COUNT = 5;

export function EmergencyResources() {
  const [hospitals, setHospitals] = useState<FindHospitalsOutput | null>(null);
  const [displayedHospitals, setDisplayedHospitals] = useState<Hospital[]>([]);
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
          setDisplayedHospitals(data?.hospitals.slice(0, INITIAL_DISPLAY_COUNT) || []);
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

  const handleLoadMore = () => {
    if (hospitals) {
      const currentCount = displayedHospitals.length;
      const nextHospitals = hospitals.hospitals.slice(0, currentCount + INITIAL_DISPLAY_COUNT);
      setDisplayedHospitals(nextHospitals);
    }
  };


  return (
    <div className="p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="text-primary" />
            Emergency Contacts (India)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between">
              <span className="font-medium flex items-center gap-2"><HeartPulse className="h-4 w-4" /> National Emergency:</span>
              <span className="font-mono text-primary">112</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-medium flex items-center gap-2"><ShieldAlert className="h-4 w-4" /> Police:</span>
              <span className="font-mono text-primary">100</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-medium flex items-center gap-2"><Ambulance className="h-4 w-4" /> Medical / Ambulance:</span>
              <span className="font-mono text-primary">102</span>
            </li>
             <li className="flex items-center justify-between">
              <span className="font-medium flex items-center gap-2"><Flame className="h-4 w-4" /> Fire:</span>
              <span className="font-mono text-primary">101</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-medium flex items-center gap-2"><PersonStanding className="h-4 w-4" /> Women Helpline:</span>
              <span className="font-mono text-primary">1091</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-medium flex items-center gap-2"><MapPin className="h-4 w-4" /> Disaster Management:</span>
              <span className="font-mono text-primary">108</span>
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
              {displayedHospitals.map((hospital, index) => (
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
         {hospitals && displayedHospitals.length < hospitals.hospitals.length && !loading && (
          <CardFooter>
            <Button onClick={handleLoadMore} variant="outline" className="w-full">
              Load More
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
