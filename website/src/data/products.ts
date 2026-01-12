import { Product, Category, CareGuide } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Indoor Plants',
    slug: 'indoor-plants',
    description: 'Beautiful plants perfect for brightening up your indoor spaces',
    image: '/images/categories/indoor.jpg',
  },
  {
    id: '2',
    name: 'Low Maintenance',
    slug: 'low-maintenance',
    description: 'Perfect for beginners or busy plant parents',
    image: '/images/categories/low-maintenance.jpg',
  },
  {
    id: '3',
    name: 'Pet Friendly',
    slug: 'pet-friendly',
    description: 'Safe plants for homes with furry friends',
    image: '/images/categories/pet-friendly.jpg',
  },
  {
    id: '4',
    name: 'Rare & Collectors',
    slug: 'rare-collectors',
    description: 'Unique specimens for the serious plant enthusiast',
    image: '/images/categories/rare.jpg',
  },
  {
    id: '5',
    name: 'Australian Natives',
    slug: 'australian-natives',
    description: 'Beautiful native Australian plants',
    image: '/images/categories/natives.jpg',
  },
  {
    id: '6',
    name: 'Succulents & Cacti',
    slug: 'succulents-cacti',
    description: 'Drought-tolerant beauties',
    image: '/images/categories/succulents.jpg',
  },
];

export const products: Product[] = [
  // LOW MAINTENANCE / EASY CARE
  {
    id: '1',
    name: 'Monstera Deliciosa',
    slug: 'monstera-deliciosa',
    price: 49.95,
    comparePrice: 65.00,
    description: `The iconic Monstera Deliciosa, also known as the Swiss Cheese Plant, is a must-have for any plant collection. Native to the tropical forests of Central America, this stunning plant features large, glossy leaves with distinctive natural holes (fenestrations) that develop as the plant matures.

This easy-care plant thrives in bright, indirect light but tolerates lower light conditions. Water when the top few centimeters of soil feel dry, typically every 1-2 weeks. The Monstera is a natural climber and will appreciate a moss pole or support as it grows.

**What's included:**
- Healthy Monstera Deliciosa plant
- 140mm nursery pot
- Care card with detailed instructions`,
    shortDescription: 'The iconic Swiss Cheese Plant with stunning fenestrated leaves',
    images: ['/images/products/monstera-1.jpg', '/images/products/monstera-2.jpg'],
    category: 'indoor-plants',
    tags: ['trending', 'beginner-friendly', 'statement-plant', 'air-purifying'],
    inStock: true,
    stockQuantity: 25,
    careLevel: 'easy',
    lightRequirement: 'bright-indirect',
    wateringFrequency: 'Every 1-2 weeks',
    petFriendly: false,
    size: 'medium',
    potSize: '140mm',
  },
  {
    id: '2',
    name: 'Snake Plant (Sansevieria)',
    slug: 'snake-plant-sansevieria',
    price: 34.95,
    description: `The Snake Plant, also known as Mother-in-Law's Tongue, is one of the most resilient and low-maintenance houseplants available. Its striking upright leaves feature beautiful green and yellow variegation, making it a stunning architectural addition to any space.

Perfect for beginners, the Snake Plant thrives on neglect. It tolerates low light, infrequent watering, and a wide range of temperatures. NASA research has shown it to be one of the best air-purifying plants, removing toxins like formaldehyde and benzene.

**What's included:**
- Healthy Snake Plant
- 140mm nursery pot
- Care card`,
    shortDescription: 'The ultimate low-maintenance plant that thrives on neglect',
    images: ['/images/products/snake-plant-1.jpg'],
    category: 'low-maintenance',
    tags: ['beginner-friendly', 'air-purifying', 'low-light', 'drought-tolerant'],
    inStock: true,
    stockQuantity: 40,
    careLevel: 'easy',
    lightRequirement: 'low',
    wateringFrequency: 'Every 2-4 weeks',
    petFriendly: false,
    size: 'medium',
    potSize: '140mm',
  },
  {
    id: '3',
    name: 'Golden Pothos',
    slug: 'golden-pothos',
    price: 24.95,
    description: `The Golden Pothos is the perfect starter plant for anyone new to plant parenthood. This trailing beauty features heart-shaped leaves splashed with golden-yellow variegation that brightens any room.

Incredibly forgiving, Pothos can handle low light, irregular watering, and general neglect. It looks stunning in a hanging basket, trailing from a shelf, or climbing up a support. Plus, it's one of the fastest-growing houseplants, giving you quick gratification.

**What's included:**
- Healthy Golden Pothos
- 130mm nursery pot
- Care card`,
    shortDescription: 'The perfect trailing plant for beginners',
    images: ['/images/products/pothos-1.jpg'],
    category: 'low-maintenance',
    tags: ['beginner-friendly', 'trailing', 'air-purifying', 'fast-growing'],
    inStock: true,
    stockQuantity: 50,
    careLevel: 'easy',
    lightRequirement: 'low',
    wateringFrequency: 'Every 1-2 weeks',
    petFriendly: false,
    size: 'small',
    potSize: '130mm',
  },
  {
    id: '4',
    name: 'ZZ Plant (Zamioculcas)',
    slug: 'zz-plant',
    price: 44.95,
    description: `The ZZ Plant is virtually indestructible, making it perfect for offices, dark corners, and forgetful waterers. Its glossy, dark green leaves grow on graceful, arching stems, creating a sophisticated look.

Native to East Africa, the ZZ Plant has evolved to survive drought conditions by storing water in its rhizomes. This means it actually prefers to be underwatered rather than overwatered. It tolerates low light better than almost any other houseplant.

**What's included:**
- Healthy ZZ Plant
- 140mm nursery pot
- Care card`,
    shortDescription: 'The virtually indestructible office plant',
    images: ['/images/products/zz-plant-1.jpg'],
    category: 'low-maintenance',
    tags: ['beginner-friendly', 'low-light', 'drought-tolerant', 'office-plant'],
    inStock: true,
    stockQuantity: 30,
    careLevel: 'easy',
    lightRequirement: 'low',
    wateringFrequency: 'Every 2-4 weeks',
    petFriendly: false,
    size: 'medium',
    potSize: '140mm',
  },
  {
    id: '5',
    name: 'Peace Lily',
    slug: 'peace-lily',
    price: 39.95,
    description: `The Peace Lily is beloved for its elegant white flowers and lush, dark green foliage. One of the few flowering houseplants that thrives in low light, it adds a touch of serenity to any space.

This plant is also a communication champion - it will visibly droop when it needs water, then perk back up within hours of being watered. NASA studies ranked it among the top air-purifying plants.

**What's included:**
- Healthy Peace Lily (may or may not be in bloom)
- 140mm nursery pot
- Care card`,
    shortDescription: 'Elegant flowering plant that tells you when it needs water',
    images: ['/images/products/peace-lily-1.jpg'],
    category: 'indoor-plants',
    tags: ['flowering', 'air-purifying', 'low-light', 'beginner-friendly'],
    inStock: true,
    stockQuantity: 35,
    careLevel: 'easy',
    lightRequirement: 'low',
    wateringFrequency: 'Weekly',
    petFriendly: false,
    size: 'medium',
    potSize: '140mm',
  },
  // PET FRIENDLY
  {
    id: '6',
    name: 'Boston Fern',
    slug: 'boston-fern',
    price: 29.95,
    description: `The Boston Fern is a classic houseplant with gorgeous arching fronds of delicate, feathery foliage. Perfect for hanging baskets or elevated plant stands where its fronds can cascade beautifully.

Great news for pet owners - Boston Ferns are completely non-toxic to cats and dogs! They love humidity, making them perfect for bathrooms or kitchens. Regular misting will keep them looking their lush best.

**What's included:**
- Healthy Boston Fern
- 140mm hanging pot
- Care card`,
    shortDescription: 'Lush, pet-safe fern perfect for hanging displays',
    images: ['/images/products/boston-fern-1.jpg'],
    category: 'pet-friendly',
    tags: ['pet-safe', 'hanging', 'humidity-loving', 'air-purifying'],
    inStock: true,
    stockQuantity: 20,
    careLevel: 'moderate',
    lightRequirement: 'medium',
    wateringFrequency: 'Twice weekly',
    petFriendly: true,
    size: 'medium',
    potSize: '140mm',
  },
  {
    id: '7',
    name: 'Spider Plant',
    slug: 'spider-plant',
    price: 22.95,
    description: `The Spider Plant is a quintessential houseplant that's been popular for generations - and for good reason. Its arching green and white striped leaves are attractive, and it regularly produces "babies" (plantlets) that can be propagated.

Completely safe for pets and incredibly resilient, the Spider Plant is perfect for beginners and experienced plant parents alike. It's also one of NASA's top air-purifying plants.

**What's included:**
- Healthy Spider Plant
- 130mm nursery pot
- Care card`,
    shortDescription: 'Classic pet-safe plant that produces adorable babies',
    images: ['/images/products/spider-plant-1.jpg'],
    category: 'pet-friendly',
    tags: ['pet-safe', 'beginner-friendly', 'air-purifying', 'propagation'],
    inStock: true,
    stockQuantity: 45,
    careLevel: 'easy',
    lightRequirement: 'medium',
    wateringFrequency: 'Weekly',
    petFriendly: true,
    size: 'small',
    potSize: '130mm',
  },
  {
    id: '8',
    name: 'Calathea Medallion',
    slug: 'calathea-medallion',
    price: 42.95,
    description: `The Calathea Medallion is a showstopper with its large, round leaves featuring intricate patterns of green, cream, and purple. The undersides of the leaves are a gorgeous deep purple.

Like other prayer plants, Calathea leaves move throughout the day, folding up at night as if in prayer. Safe for pets and absolutely stunning, this plant does best with consistent moisture and humidity.

**What's included:**
- Healthy Calathea Medallion
- 140mm nursery pot
- Care card`,
    shortDescription: 'Stunning patterned leaves that move throughout the day',
    images: ['/images/products/calathea-1.jpg'],
    category: 'pet-friendly',
    tags: ['pet-safe', 'patterned-foliage', 'prayer-plant', 'humidity-loving'],
    inStock: true,
    stockQuantity: 15,
    careLevel: 'moderate',
    lightRequirement: 'medium',
    wateringFrequency: 'Twice weekly',
    petFriendly: true,
    size: 'medium',
    potSize: '140mm',
  },
  // RARE & COLLECTORS
  {
    id: '9',
    name: 'Philodendron Pink Princess',
    slug: 'philodendron-pink-princess',
    price: 129.95,
    comparePrice: 159.00,
    description: `The Philodendron Pink Princess is one of the most sought-after houseplants in the world. Its dark, almost black leaves are splashed with vibrant pink variegation, making each leaf a unique work of art.

This rare beauty is a climbing philodendron that will appreciate a moss pole. The pink variegation is natural and each plant is unique. Provide bright, indirect light to maintain the best colour.

**What's included:**
- Healthy Pink Princess with visible pink variegation
- 140mm nursery pot
- Detailed care guide`,
    shortDescription: 'The highly coveted plant with stunning pink variegation',
    images: ['/images/products/pink-princess-1.jpg'],
    category: 'rare-collectors',
    tags: ['rare', 'variegated', 'collector', 'philodendron'],
    inStock: true,
    stockQuantity: 8,
    careLevel: 'moderate',
    lightRequirement: 'bright-indirect',
    wateringFrequency: 'Every 1-2 weeks',
    petFriendly: false,
    size: 'small',
    potSize: '140mm',
  },
  {
    id: '10',
    name: 'Monstera Thai Constellation',
    slug: 'monstera-thai-constellation',
    price: 249.95,
    description: `The Monstera Thai Constellation is a tissue-cultured variety of Monstera with stunning cream and white variegation scattered across its leaves like stars - hence the name "constellation."

Unlike some variegated plants, Thai Constellation's variegation is stable and won't revert to green. Each leaf develops unique patterns. This is a true collector's piece that makes a stunning focal point.

**What's included:**
- Healthy Thai Constellation with variegation
- 140mm nursery pot
- Premium care guide`,
    shortDescription: 'Stunning stable variegation like a starry night sky',
    images: ['/images/products/thai-constellation-1.jpg'],
    category: 'rare-collectors',
    tags: ['rare', 'variegated', 'collector', 'monstera', 'statement-plant'],
    inStock: true,
    stockQuantity: 5,
    careLevel: 'moderate',
    lightRequirement: 'bright-indirect',
    wateringFrequency: 'Every 1-2 weeks',
    petFriendly: false,
    size: 'medium',
    potSize: '140mm',
  },
  {
    id: '11',
    name: 'Philodendron Verrucosum',
    slug: 'philodendron-verrucosum',
    price: 89.95,
    description: `The Philodendron Verrucosum is a stunning climbing aroid prized for its velvety, heart-shaped leaves with prominent veining. The deep green leaves have a luxurious texture, and the undersides display beautiful red-purple colouring.

The petioles (leaf stems) are covered in fuzzy "hairs" which give this plant its name (verrucosum means "warty"). A must-have for serious collectors.

**What's included:**
- Healthy Philodendron Verrucosum
- 140mm nursery pot
- Collector's care guide`,
    shortDescription: 'Velvety leaves with stunning veining and fuzzy petioles',
    images: ['/images/products/verrucosum-1.jpg'],
    category: 'rare-collectors',
    tags: ['rare', 'velvet-leaf', 'collector', 'philodendron', 'climbing'],
    inStock: true,
    stockQuantity: 10,
    careLevel: 'expert',
    lightRequirement: 'bright-indirect',
    wateringFrequency: 'Weekly',
    petFriendly: false,
    size: 'small',
    potSize: '140mm',
  },
  // AUSTRALIAN NATIVES
  {
    id: '12',
    name: 'Grevillea \'Robyn Gordon\'',
    slug: 'grevillea-robyn-gordon',
    price: 34.95,
    description: `Grevillea 'Robyn Gordon' is one of Australia's most popular native plants, renowned for its spectacular red and orange spider-like flowers that bloom almost year-round. It attracts native birds, especially honeyeaters, to your garden.

This hardy shrub is drought-tolerant once established and thrives in full sun. Perfect for native gardens, hedges, or as a stunning specimen plant. Grows to approximately 1.5m tall and wide.

**What's included:**
- Healthy Grevillea 'Robyn Gordon'
- 140mm nursery pot
- Native plant care guide`,
    shortDescription: 'Year-round flowering native that attracts birds',
    images: ['/images/products/grevillea-1.jpg'],
    category: 'australian-natives',
    tags: ['native', 'flowering', 'bird-attracting', 'drought-tolerant'],
    inStock: true,
    stockQuantity: 25,
    careLevel: 'easy',
    lightRequirement: 'direct',
    wateringFrequency: 'Every 1-2 weeks once established',
    petFriendly: true,
    size: 'medium',
    potSize: '140mm',
  },
  {
    id: '13',
    name: 'Kangaroo Paw',
    slug: 'kangaroo-paw',
    price: 29.95,
    description: `The Kangaroo Paw (Anigozanthos) is an iconic Australian native with unique furry, paw-shaped flowers in vibrant colours. This variety produces stunning red and green flowers that are perfect for cut arrangements.

Native to Western Australia, these plants are drought-tolerant and love full sun. They're perfect for adding a uniquely Australian touch to gardens and make excellent cut flowers.

**What's included:**
- Healthy Kangaroo Paw
- 140mm nursery pot
- Native plant care guide`,
    shortDescription: 'Iconic Australian native with unique paw-shaped flowers',
    images: ['/images/products/kangaroo-paw-1.jpg'],
    category: 'australian-natives',
    tags: ['native', 'flowering', 'drought-tolerant', 'cut-flowers'],
    inStock: true,
    stockQuantity: 30,
    careLevel: 'easy',
    lightRequirement: 'direct',
    wateringFrequency: 'Every 1-2 weeks',
    petFriendly: true,
    size: 'medium',
    potSize: '140mm',
  },
  // SUCCULENTS
  {
    id: '14',
    name: 'Echeveria \'Lola\'',
    slug: 'echeveria-lola',
    price: 16.95,
    description: `Echeveria 'Lola' is a gorgeous rosette-forming succulent with pale lavender-pink leaves that have a delicate powdery coating. Its compact, symmetrical form makes it look like a perfectly crafted rose.

Like all succulents, 'Lola' is drought-tolerant and thrives in bright light. Perfect for sunny windowsills, succulent arrangements, or as part of a collection. The colours intensify with more light exposure.

**What's included:**
- Healthy Echeveria 'Lola'
- 70mm nursery pot
- Succulent care card`,
    shortDescription: 'Perfect rose-shaped succulent in soft lavender-pink',
    images: ['/images/products/echeveria-1.jpg'],
    category: 'succulents-cacti',
    tags: ['succulent', 'drought-tolerant', 'rosette', 'pink'],
    inStock: true,
    stockQuantity: 60,
    careLevel: 'easy',
    lightRequirement: 'direct',
    wateringFrequency: 'Every 2-3 weeks',
    petFriendly: true,
    size: 'small',
    potSize: '70mm',
  },
  {
    id: '15',
    name: 'String of Pearls',
    slug: 'string-of-pearls',
    price: 24.95,
    description: `The String of Pearls (Senecio rowleyanus) is a unique trailing succulent with round, bead-like leaves that cascade beautifully from hanging baskets or shelves. It's one of the most popular and eye-catching succulents.

Native to South Africa, this plant has evolved its unusual leaf shape to minimise water loss. It prefers bright light and infrequent watering - let the soil dry completely between waterings.

**What's included:**
- Healthy String of Pearls
- 100mm hanging pot
- Succulent care card`,
    shortDescription: 'Unique trailing succulent with bead-like leaves',
    images: ['/images/products/string-of-pearls-1.jpg'],
    category: 'succulents-cacti',
    tags: ['succulent', 'trailing', 'hanging', 'drought-tolerant'],
    inStock: true,
    stockQuantity: 35,
    careLevel: 'moderate',
    lightRequirement: 'bright-indirect',
    wateringFrequency: 'Every 2-3 weeks',
    petFriendly: false,
    size: 'small',
    potSize: '100mm',
  },
  {
    id: '16',
    name: 'Fiddle Leaf Fig',
    slug: 'fiddle-leaf-fig',
    price: 79.95,
    comparePrice: 99.00,
    description: `The Fiddle Leaf Fig (Ficus lyrata) remains one of the most popular statement plants, gracing the pages of interior design magazines and Instagram feeds worldwide. Its large, violin-shaped leaves make a dramatic architectural impact.

While it has a reputation for being finicky, success comes down to consistency - consistent light, consistent watering, and avoiding cold drafts. Once you find its happy spot, it will reward you with stunning growth.

**What's included:**
- Healthy Fiddle Leaf Fig
- 200mm nursery pot
- Detailed care guide`,
    shortDescription: 'The iconic designer plant with dramatic foliage',
    images: ['/images/products/fiddle-leaf-1.jpg'],
    category: 'indoor-plants',
    tags: ['statement-plant', 'trending', 'designer', 'large-plant'],
    inStock: true,
    stockQuantity: 15,
    careLevel: 'moderate',
    lightRequirement: 'bright-indirect',
    wateringFrequency: 'Weekly',
    petFriendly: false,
    size: 'large',
    potSize: '200mm',
  },
];

export const careGuides: CareGuide[] = [
  {
    id: '1',
    slug: 'watering-guide-for-beginners',
    title: 'The Complete Watering Guide for Beginners',
    excerpt: 'Learn how to water your plants correctly - the #1 cause of houseplant death is overwatering!',
    content: `# The Complete Watering Guide for Beginners

## Why Watering Matters

Overwatering is the number one killer of houseplants. Understanding when and how to water is crucial for keeping your plants healthy and thriving.

## The Golden Rule: Check Before You Water

Never water on a schedule! Instead, check your plant's soil before watering. Here's how:

### The Finger Test
1. Insert your finger 2-3cm into the soil
2. If it feels dry, it's time to water
3. If it feels moist, wait a few more days

### Signs Your Plant Needs Water
- Wilting or drooping leaves
- Dry, pulling-away-from-pot soil
- Lighter pot weight
- Crispy leaf edges

### Signs of Overwatering
- Yellowing leaves
- Soft, mushy stems
- Fungus gnats around soil
- Moldy soil surface
- Root rot (brown, mushy roots)

## How to Water Correctly

### The Soak Method
1. Water thoroughly until it drains from the bottom
2. Let all excess water drain completely
3. Empty the saucer after 30 minutes
4. Don't water again until the soil has dried appropriately

### Water Quality Tips
- Let tap water sit overnight to allow chlorine to evaporate
- Use room temperature water
- Rainwater is excellent for plants
- Some plants are sensitive to tap water (like Calatheas)

## Watering by Plant Type

### Succulents & Cacti
- Water very sparingly - every 2-4 weeks
- Let soil dry completely between waterings
- Water less in winter

### Tropical Plants
- Keep soil lightly moist but not soggy
- Most prefer weekly watering
- Love humidity - mist regularly

### Ferns
- Keep soil consistently moist
- Never let them dry out completely
- Mist frequently for humidity`,
    plantTypes: ['All Indoor Plants'],
    image: '/images/guides/watering.jpg',
  },
  {
    id: '2',
    slug: 'light-requirements-explained',
    title: 'Understanding Plant Light Requirements',
    excerpt: 'Bright indirect? Low light? Learn what these terms actually mean for your home.',
    content: `# Understanding Plant Light Requirements

## Light Level Definitions

### Direct Light
- Unfiltered sunlight hitting the plant directly
- Found in north-facing windows (in Australia) or outdoors
- Only suitable for succulents, cacti, and some natives
- Can burn most houseplants

### Bright Indirect Light
- The most requested light condition for houseplants
- Near a window but not in direct sun
- Light is filtered through sheer curtains
- Behind a larger plant that filters light
- About 1-2 metres from a sunny window

### Medium Light
- Further from windows (2-3 metres)
- East or west-facing rooms
- Offices with fluorescent lighting
- You can read comfortably without extra light

### Low Light
- Far from windows
- North-facing rooms (in Australia)
- Bathrooms with small windows
- Not NO light - all plants need some light

## Signs Your Plant Needs More Light
- Leggy, stretched growth
- Small, pale leaves
- Leaning toward light source
- No new growth
- Variegation fading

## Signs of Too Much Light
- Brown, crispy leaf edges
- Bleached, pale leaves
- Wilting despite moist soil
- Sunburn spots

## Best Plants for Each Light Level

### Low Light Champions
- Snake Plant
- ZZ Plant
- Pothos
- Peace Lily

### Bright Indirect Light Lovers
- Monstera
- Fiddle Leaf Fig
- Most Philodendrons
- Rubber Plant

### Direct Light Tolerant
- Succulents
- Cacti
- Australian Natives
- Some Ficus varieties`,
    plantTypes: ['All Indoor Plants'],
    image: '/images/guides/light.jpg',
  },
  {
    id: '3',
    slug: 'pet-safe-plants-guide',
    title: 'Pet-Safe Plants: A Complete Guide',
    excerpt: 'Keep your furry friends safe with these non-toxic plant options.',
    content: `# Pet-Safe Plants: A Complete Guide

## Why This Matters

Many popular houseplants are toxic to cats and dogs. While most pets won't seriously harm themselves, some plants can cause significant health issues. If you have curious pets, it's best to stick to non-toxic options.

## Top Pet-Safe Plants

### Spider Plant
- Completely non-toxic
- Easy to grow
- Produces babies you can propagate
- Great air purifier

### Boston Fern
- Safe for all pets
- Lush, beautiful fronds
- Great for hanging baskets
- Loves humidity

### Calathea Varieties
- All Calatheas are pet-safe
- Beautiful patterned leaves
- Prayer plant movement
- Prefer indirect light

### Peperomia
- Large family of safe plants
- Many varieties to collect
- Compact and colourful
- Easy care

### Parlour Palm
- Classic pet-safe palm
- Elegant fronds
- Tolerates low light
- Safe for cats and dogs

### African Violet
- Completely non-toxic
- Beautiful flowers
- Compact size
- Great for windowsills

## Toxic Plants to Avoid

### Highly Toxic
- Lilies (especially dangerous to cats)
- Sago Palm
- Oleander
- Azaleas

### Moderately Toxic
- Monstera
- Philodendron
- Pothos
- Snake Plant
- ZZ Plant
- Fiddle Leaf Fig

## What to Do If Your Pet Eats a Plant

1. Identify the plant
2. Call your vet or animal poison control
3. Watch for symptoms: vomiting, drooling, lethargy
4. Bring a sample of the plant to the vet`,
    plantTypes: ['Pet-Safe Plants'],
    image: '/images/guides/pets.jpg',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.category === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}

export function getCareGuideBySlug(slug: string): CareGuide | undefined {
  return careGuides.find(g => g.slug === slug);
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(lowercaseQuery) ||
    p.description.toLowerCase().includes(lowercaseQuery) ||
    p.tags.some(t => t.toLowerCase().includes(lowercaseQuery))
  );
}
