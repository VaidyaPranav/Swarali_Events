const image = (id, width = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const galleryFilters = ['All', 'Birthdays', 'Saree Functions', 'Gruhapravesham', 'Weddings', 'Engagements', 'Others']

export const galleryItems = [
  { id: 'floral-wedding', title: 'An evening in bloom', category: 'Wedding', filter: 'Weddings', image: image('photo-1537633552985-df8429e8048b'), alt: 'Elegant wedding reception decorated with flowers and warm lights', shape: 'tall' },
  { id: 'rose-birthday', title: 'A day in rose', category: 'Birthday', filter: 'Birthdays', image: image('photo-1523438885200-e635ba2c371e'), alt: 'Festive celebration table with flowers and soft candlelight', shape: 'wide' },
  { id: 'intimate-dinner', title: 'Gathered in good company', category: 'Anniversary', filter: 'Others', image: image('photo-1492684223066-81342ee5ff30'), alt: 'Intimate event table decorated with delicate floral arrangements', shape: 'regular' },
  { id: 'garden-table', title: 'The garden gathering', category: 'Engagement', filter: 'Engagements', image: image('photo-1527529482837-4698179dc6ce'), alt: 'Outdoor garden celebration with romantic event styling', shape: 'tall' },
  { id: 'wedding-details', title: 'A little golden hour', category: 'Wedding', filter: 'Weddings', image: image('photo-1469334031218-e382a71b716b'), alt: 'Beautifully styled reception table under soft golden lighting', shape: 'regular' },
  { id: 'celebration-flowers', title: 'Petals & promises', category: 'Engagement', filter: 'Engagements', image: image('photo-1512813195386-6cf811ad3542'), alt: 'Floral event arrangement with a soft romantic palette', shape: 'wide' },
  { id: 'bright-birthday', title: 'A joyful little occasion', category: 'Birthday', filter: 'Birthdays', image: image('photo-1520857014576-2c4f4c972b57'), alt: 'Colorful party decorations arranged for a joyful birthday', shape: 'regular' },
  { id: 'ceremony-table', title: 'Made for togetherness', category: 'Saree function', filter: 'Saree Functions', image: image('photo-1511578314322-379afb476865'), alt: 'Warm floral ceremony styling for a family celebration', shape: 'tall' },
  { id: 'new-home', title: 'A beautiful new beginning', category: 'Gruhapravesham', filter: 'Gruhapravesham', image: image('photo-1478146896981-b80fe463b330'), alt: 'Welcoming home celebration table with fresh flowers', shape: 'regular' },
  { id: 'baby-shower', title: 'A little one on the way', category: 'Baby shower', filter: 'Others', image: image('photo-1511988617509-a57c8a288659'), alt: 'Delicate pastel-inspired floral details for a baby shower', shape: 'wide' },
  { id: 'intimate-wedding', title: 'Forever starts here', category: 'Wedding', filter: 'Weddings', image: image('photo-1469371670807-013ccf25f16a'), alt: 'Intimate wedding setting with candlelight and flowers', shape: 'regular' },
  { id: 'family-celebration', title: 'A day for the whole family', category: 'Naming ceremony', filter: 'Others', image: image('photo-1511285560929-80b456fea0bc'), alt: 'Family celebration venue with thoughtful event decorations', shape: 'tall' },
]
