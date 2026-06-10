
export interface RSVPData {
  name: string;
  attending: boolean;
  guests: number;
  message?: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
