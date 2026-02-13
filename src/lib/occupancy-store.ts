
"use client"

import { useState, useEffect } from 'react';

export type Course = {
  id: string;
  name: string;
  instructor: string;
  day: number; // 0-6
  startTime: string; // HH:mm
  endTime: string; // HH:mm
};

export type LogEvent = {
  id: string;
  type: 'entry' | 'exit';
  timestamp: string;
  countAfter: number;
};

// Mock data
const INITIAL_SCHEDULE: Course[] = [
  { id: '1', name: 'Computer Architecture', instructor: 'Dr. Smith', day: 1, startTime: '09:00', endTime: '11:00' },
  { id: '2', name: 'Network Security', instructor: 'Prof. Jones', day: 2, startTime: '13:00', endTime: '15:00' },
  { id: '3', name: 'AI Fundamentals', instructor: 'Dr. Lee', day: 4, startTime: '10:00', endTime: '12:00' },
];

const MAX_CAPACITY = 30;

export function useOccupancy() {
  const [count, setCount] = useState(12);
  const [logs, setLogs] = useState<LogEvent[]>([]);
  const [schedule, setSchedule] = useState<Course[]>(INITIAL_SCHEDULE);
  const [alerts, setAlerts] = useState<string[]>([]);

  const addEvent = (type: 'entry' | 'exit') => {
    setCount((prev) => {
      const nextCount = type === 'entry' ? prev + 1 : Math.max(0, prev - 1);
      
      const newLog: LogEvent = {
        id: Math.random().toString(36).substr(2, 9),
        type,
        timestamp: new Date().toISOString(),
        countAfter: nextCount,
      };
      
      setLogs((prevLogs) => [newLog, ...prevLogs].slice(0, 100));

      if (nextCount >= MAX_CAPACITY) {
        setAlerts(prev => [`Capacity reached! Current count: ${nextCount}`, ...prev].slice(0, 5));
      }

      return nextCount;
    });
  };

  const isCurrentSessionAuthorized = () => {
    const now = new Date();
    const day = now.getDay();
    const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    
    if (count === 0) return true;

    const activeCourse = schedule.find(c => {
      return c.day === day && time >= c.startTime && time <= c.endTime;
    });

    return !!activeCourse;
  };

  return {
    count,
    maxCapacity: MAX_CAPACITY,
    logs,
    schedule,
    alerts,
    addEvent,
    isCurrentSessionAuthorized,
    setSchedule,
  };
}
