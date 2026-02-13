# **App Name**: OccuTrack Lab

## Core Features:

- Real-time Occupancy Dashboard: Displays the current number of occupants in the laboratory and indicates capacity status via a React-based web dashboard.
- Arduino Sensor Integration: Processes entry and exit data from connected Arduino IR sensors to update occupancy counts in the React application.
- Web-Based Capacity Alerts: Sends non-disruptive web notifications to administrators via the React dashboard when the laboratory reaches or exceeds maximum capacity.
- Course Schedule Management: Allows administrators to define, view, and manage scheduled course times for lab usage within the React application.
- Unauthorized Access Monitoring: Identifies and flags potential unauthorized lab usage by comparing real-time occupancy against the active course schedule.
- Historical Occupancy Logs: Records and stores all entry and exit events with timestamps for historical review and auditing purposes.
- Basic Usage Reports: Provides simple graphical summaries and historical data exports for lab usage analysis in the React application.

## Style Guidelines:

- The overall color scheme will be dark, evoking a modern, professional, and technology-focused environment, suitable for continuous monitoring in a computer lab setting.
- Primary color: A vibrant yet precise blue (#2E97F0), symbolizing data, technology, and clarity, chosen to stand out clearly against a dark background.
- Background color: A very dark, desaturated blue-gray (#191E24), providing a calm, non-distracting canvas that highlights informational elements.
- Accent color: A soft, cool lavender (#BFB3E6), analogous to the primary blue, offering visual differentiation for alerts or interactive elements without being overly bright.
- Body and headline font: 'Inter', a clean, modern sans-serif chosen for its excellent readability and neutrality, suitable for displaying numerical data and text in a technical context.
- Utilize simple, outline-style icons for clarity and a minimalist aesthetic. Icons should visually represent functions such as people count, schedules, alerts, and historical data.
- Implement a clean, dashboard-style layout with well-defined sections for real-time occupancy, notifications, and quick access to scheduling and reports, prioritizing critical information display.
- Incorporate subtle and swift animations for real-time data updates and navigation transitions, ensuring a smooth user experience without distracting from the monitoring tasks.