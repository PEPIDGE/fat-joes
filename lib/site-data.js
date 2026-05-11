export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/about', label: 'About' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/contact', label: 'Contact' }
];

export const heroStats = [
  { value: '5k+', label: 'Orders per month' },
  { value: '4.9', label: 'Average rating' },
  { value: '50+', label: 'Menu items' },
  { value: '100%', label: 'Cooked fresh' }
];

export const featuredItems = [
  {
    name: 'Pepperoni Plus Pizza',
    category: 'Signature Pizza',
    price: 'From £9.99',
    description: 'Stone-baked base, rich tomato sauce, double pepperoni and a heavy cheddar finish.',
    image: 'https://images.unsplash.com/photo-1716237387578-11ac7842b31e?w=1200&auto=format&fit=crop&q=80',
    tags: ['Best seller', 'Crowd favorite']
  },
  {
    name: 'Fat Joes Double Burger',
    category: 'Smash Burger',
    price: 'From £8.50',
    description: 'Two smashed beef patties, melted cheese, burger sauce and crisp salad on a toasted bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&auto=format&fit=crop&q=80',
    tags: ['Signature', 'Loaded']
  },
  {
    name: 'Rocher Madness Milkshake',
    category: 'Dessert Shake',
    price: '£5.50',
    description: 'Ferrero Rocher blended with chocolate sauce and finished with whipped cream.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=1200&auto=format&fit=crop&q=80',
    tags: ['Signature', 'Fan favorite']
  }
];

export const trustCards = [
  {
    title: 'Fresh to order',
    text: 'No warming trays, no batch cooking. Every pizza, burger and box is made when you order.'
  },
  {
    title: 'Late-night friendly',
    text: 'Built for post-match hunger, family dinners and late deliveries across Perth.'
  },
  {
    title: 'Premium portions',
    text: 'Big boxes, stacked burgers and shakes that feel like a proper treat, not a compromise.'
  }
];

export const categoryHighlights = [
  {
    slug: 'burgers',
    title: 'Burgers',
    description: 'Smash burgers, chicken fillets and stacked specials with strong visuals and a clean premium finish.',
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=1200&auto=format&fit=crop&q=80'
  },
  {
    slug: 'pizza',
    title: 'Pizza',
    description: 'Loaded pizzas with bold toppings, handmade dough and rich, melty cheese.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&auto=format&fit=crop&q=80'
  },
  {
    slug: 'loaded-fries',
    title: 'Loaded Fries',
    description: 'Signature fries, doner meat and cheese-heavy boxes made for sharing.',
    image: 'https://images.unsplash.com/photo-1635349941289-7afc9d2261c9?w=1200&auto=format&fit=crop&q=80'
  }
];

export const menuSections = [
  {
    slug: 'pizza',
    eyebrow: 'Menu / Pizza',
    title: 'Handmade dough, bold toppings and a proper late-night pizza build.',
    description: 'All pizzas are made fresh to order with mozzarella, cheddar and our house tomato sauce.',
    products: [
      {
        name: 'Margherita Classica',
        price: 'From £9.99',
        description: 'Tomato base, mozzarella and cheddar cheese.',
        image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=1200&auto=format&fit=crop&q=80',
        tags: ['Best seller']
      },
      {
        name: 'Chicken Supreme',
        price: 'From £10.99',
        description: 'Chicken, sweetcorn and mushrooms for a balanced, hearty slice.',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&auto=format&fit=crop&q=80',
        tags: ['Popular']
      },
      {
        name: 'Hot & Spicy',
        price: 'From £11.49',
        description: 'Pepperoni, spicy chicken, chilli, mixed peppers and jalapeños.',
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=1200&auto=format&fit=crop&q=80',
        tags: ['Spicy', 'Best seller']
      },
      {
        name: 'Fat Joes Special Pizza',
        price: 'From £13.99',
        description: 'Pepperoni, chicken tikka, mixed peppers and jalapeños.',
        image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=1200&auto=format&fit=crop&q=80',
        tags: ['Signature']
      }
    ]
  },
  {
    slug: 'loaded-fries',
    eyebrow: 'Menu / Loaded Fries',
    title: 'Heavy, cheese-first sides designed to feel like a full meal.',
    description: 'Built for sharing or going all in. Crispy fries, toppings, sauces and a bold finish.',
    products: [
      {
        name: 'Fat Joes Special Loaded Fries',
        price: '£9.99',
        description: 'Crispy chips with peppers, onions, house spices and a double cheese finish.',
        image: 'https://images.unsplash.com/photo-1637933295077-9e7c7af3f2ea?w=1200&auto=format&fit=crop&q=80',
        tags: ['Signature', 'Best seller']
      },
      {
        name: 'Chicken Tikka Loaded Fries',
        price: '£7.99',
        description: 'Tikka-spiced chicken, raita drizzle, mango chutney and coriander.',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1200&auto=format&fit=crop&q=80',
        tags: ['Loaded']
      },
      {
        name: 'Doner Meat Loaded Fries',
        price: '£7.99',
        description: 'Tender carved doner meat over fries with garlic mayo and chilli.',
        image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=1200&auto=format&fit=crop&q=80',
        tags: ['Popular']
      }
    ]
  },
  {
    slug: 'shakes',
    eyebrow: 'Menu / Shakes',
    title: 'Thick shakes with dessert-shop energy and a premium finish.',
    description: 'We build shakes like a dessert course, not a drink order.',
    products: [
      {
        name: 'Rocher Madness',
        price: '£5.50',
        description: 'Ferrero Rocher blended in, chocolate sauce drizzle and whipped cream.',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=1200&auto=format&fit=crop&q=80',
        tags: ['Signature']
      },
      {
        name: 'Oreo Dream',
        price: '£5.50',
        description: 'Oreo biscuits blended with chocolate sauce and whipped cream.',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1200&auto=format&fit=crop&q=80',
        tags: ['Fan favorite']
      },
      {
        name: 'Biscotti',
        price: '£5.50',
        description: 'Biscoff biscuits, biscotti sauce and a thick cream finish.',
        image: 'https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?w=1200&auto=format&fit=crop&q=80',
        tags: ['Dessert']
      }
    ]
  }
];

export const burgerItems = [
  {
    name: 'Blockbuster Burger',
    price: 'From £6.50',
    description: 'Chicken breast fillet, mayo, cheese and salad.',
    image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=1200&auto=format&fit=crop&q=80',
    tags: ['Chicken']
  },
  {
    name: 'Blazing Chick Burger',
    price: 'From £6.99',
    description: 'Spicy chicken breast fillet, hot sauce, salad and cheese.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&auto=format&fit=crop&q=80',
    tags: ['Spicy', 'Best seller']
  },
  {
    name: 'New Yorker Burger',
    price: 'From £7.50',
    description: 'Beef patty, turkey bacon, house sauce, salad and cheese.',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=1200&auto=format&fit=crop&q=80',
    tags: ['Beef']
  },
  {
    name: 'The Godfather Burger',
    price: 'From £7.50',
    description: 'Beef patty, doner meat, onion rings, house sauce, cheese and salad.',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=1200&auto=format&fit=crop&q=80',
    tags: ['Signature']
  },
  {
    name: 'Fat Joes Double Burger',
    price: 'From £8.50',
    description: 'Two beef patties, burger sauce, cheese and salad on a toasted bun.',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=1200&auto=format&fit=crop&q=80',
    tags: ['Best seller', 'Signature']
  },
  {
    name: 'Fat Joes Special Burger',
    price: 'From £8.50',
    description: 'Beef patty, chicken tikka, tangy sauce, cheese and salad.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&auto=format&fit=crop&q=80',
    tags: ['Loaded']
  }
];

export const burgerExtras = [
  'Add hash brown',
  'Add turkey bacon',
  'Add a cheese slice',
  'Upgrade to meal with fries and drink'
];

export const testimonials = [
  {
    name: 'Raj Kumar',
    meta: 'Google Review',
    quote: 'Best place in Perth. The burgers and pizzas are consistently excellent, and the shakes are unreal.'
  },
  {
    name: 'Sarah Mitchell',
    meta: 'Google Review',
    quote: 'The loaded fries are genuinely next level. Strong branding, great portions and a proper premium feel.'
  },
  {
    name: 'Jamie Anderson',
    meta: 'Google Review',
    quote: 'Fast, fresh and the menu reads like a real production takeaway site. You can tell this place cares.'
  },
  {
    name: 'Amir Hassan',
    meta: 'Google Review',
    quote: 'Hot Doner Delight pizza is insane. One of the best late-night food experiences in Perth.'
  }
];

export const aboutPoints = [
  {
    title: 'Built for late nights',
    text: 'Open for the moments when people want bold, comforting food without compromise.'
  },
  {
    title: 'High-volume production standard',
    text: 'The site is now structured like a modern restaurant brand with distinct pages, content blocks and call-to-actions.'
  },
  {
    title: 'Designed to convert',
    text: 'Menus, burger collections, reviews and contact details are separated so customers can get to what they need fast.'
  }
];

export const faqs = [
  {
    question: 'Do you make everything fresh?',
    answer: 'Yes. Orders are cooked to order, and the pizza dough is prepared in-house.'
  },
  {
    question: 'Do you offer delivery?',
    answer: 'Yes. We cover local delivery with additional charges for certain outer areas listed on the contact page.'
  },
  {
    question: 'What are your busiest items?',
    answer: 'Pepperoni pizzas, smash burgers, loaded fries and signature milkshakes are the current top sellers.'
  },
  {
    question: 'Do you cater for groups?',
    answer: 'Yes. Box meals, burger stacks and sharing sides are the best fit for groups and events.'
  }
];

export const hours = [
  { day: 'Monday', time: 'Closed' },
  { day: 'Tuesday - Thursday', time: '4:00 pm - 11:00 pm' },
  { day: 'Friday - Sunday', time: '4:30 pm - 12:00 am' }
];

export const contactDetails = [
  { label: 'Phone', value: '01738 638638', href: 'tel:+441738638638' },
  { label: 'Address', value: '7 Main St, Bridgend, Perth PH2 7HD', href: 'https://maps.google.com/?q=7+Main+St,+Bridgend,+Perth+PH2+7HD' },
  { label: 'Order type', value: 'Collection and delivery' },
  { label: 'Payments', value: 'Cash, card and contactless' }
];

export const deliveryAreas = [
  { area: 'Almondbank', fee: '£2.50' },
  { area: 'Balbeggie', fee: '£2.50' },
  { area: 'Bertha Park', fee: '£2.00' },
  { area: 'Bridge of Earn', fee: '£3.00' },
  { area: 'Glencarse', fee: '£4.00' },
  { area: 'Guildtown', fee: '£3.00' },
  { area: 'Huntingtower', fee: '£2.00' },
  { area: 'Stanley', fee: '£4.00' },
  { area: 'Forgandenny', fee: '£5.50' },
  { area: 'Pitroddie', fee: '£6.00' },
  { area: 'Luncarty', fee: '£2.50' },
  { area: 'Methven', fee: '£3.50' },
  { area: 'St Meadows', fee: '£4.00' },
  { area: 'Pitcairngreen', fee: '£3.00' },
  { area: 'Glendoick', fee: '£6.00' },
  { area: 'Abernethy', fee: '£7.00' }
];
