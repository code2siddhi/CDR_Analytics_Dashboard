const phoneNumbers = [
  '969682653', '7834892345', '6747834234', '7898734562', '6734892356',
  '98735434556', '6734893467', '955502588', '6554550369', '6734890741',
  '9867450852', '+1-555-0963', '+1-555-0159', '+1-555-0267', '+1-555-0348'
];

const locations = [
  'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ',
  'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA', 'Dallas, TX', 'San Jose, CA',
  'Austin, TX', 'Jacksonville, FL', 'Fort Worth, TX', 'Columbus, OH', 'Charlotte, NC'
];

const callTypes = ['incoming', 'outgoing', 'missed'];

function generateRandomCDRRecord(id, baseDate) {
  const randomHour = Math.floor(Math.random() * 24);
  const randomMinute = Math.floor(Math.random() * 60);
  const randomDay = Math.floor(Math.random() * 30);
  
  const timestamp = new Date(baseDate);
  timestamp.setDate(timestamp.getDate() - randomDay);
  timestamp.setHours(randomHour, randomMinute, 0, 0);
  
  const callType = callTypes[Math.floor(Math.random() * callTypes.length)];
  const duration = callType === 'missed' ? 0 : Math.floor(Math.random() * 1800) + 10; // 10 seconds to 30 minutes
  
  return {
    id,
    phoneNumber: phoneNumbers[Math.floor(Math.random() * phoneNumbers.length)],
    callType,
    duration,
    timestamp,
    dataUsage: Math.round((Math.random() * 100 + 5) * 100) / 100, // 5-105 MB
    cost: Math.round((duration / 60) * 0.15 * 100) / 100, // $0.15 per minute
    location: locations[Math.floor(Math.random() * locations.length)]
  };
}

// Generate 500 sample CDR records over the last 30 days
export const sampleCDRData = Array.from({ length: 500 }, (_, index) => 
  generateRandomCDRRecord(`cdr-${String(index + 1).padStart(3, '0')}`, new Date())
);