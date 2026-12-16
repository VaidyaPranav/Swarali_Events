const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=82`

export const services = [
  { title: 'Birthday celebrations', description: 'Joyful details for a day that is all about you.', image: image('photo-1530103862676-de8c9debad1d'), alt: 'A festive birthday celebration with bright decorations' },
  { title: 'Saree functions', description: 'A beautiful beginning, wrapped in tradition.', image: image('photo-1519225421980-715cb0215aed'), alt: 'Graceful floral arrangement for an intimate family function' },
  { title: 'Gruhapravesham', description: 'Warm welcomes for your new beginning.', image: image('photo-1519167758481-83f550bb49b3'), alt: 'A welcoming floral setup for a family celebration' },
  { title: 'Weddings', description: 'A setting as unforgettable as your love story.', image: image('photo-1529636798458-92182e662485'), alt: 'An elegant wedding venue decorated with flowers and lights' },
  { title: 'Engagements', description: 'The first page of a very lovely story.', image: image('photo-1511795409834-ef04bbd61622'), alt: 'A romantic outdoor engagement celebration' },
  { title: 'Baby showers', description: 'A little extra magic for the sweetest arrival.', image: image('photo-1464366400600-7168b8af9bc3'), alt: 'Soft, celebratory event styling with flowers and a festive table' },
  { title: 'Naming ceremonies', description: 'A heartfelt welcome for your newest love.', image: image('photo-1507504031003-b417219a0fde'), alt: 'A floral family celebration setup' },
  { title: 'Custom celebrations', description: 'Your imagination, brought beautifully to life.', image: image('photo-1470229722913-7c0e2dbbafd3'), alt: 'A warmly lit custom event space ready for celebration' },
]
