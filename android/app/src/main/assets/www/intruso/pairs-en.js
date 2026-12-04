'use strict';

// "Similar word" pairs in English: the group gets one word of the pair and the impostor gets the other.
(function (root) {
  const PAIRS = {
    Food: ['Pizza|Lasagna', 'Burger|Hot dog', 'Pancakes|Waffles', 'Ice cream|Popsicle', 'Donut|Bagel', 'Cookie|Brownie', 'Taco|Burrito', 'Sushi|Dumplings',
      'Ketchup|Mustard', 'French fries|Onion rings', 'Cupcake|Muffin', 'Milkshake|Smoothie', 'Bacon|Sausage', 'Soup|Stew', 'Toast|Croissant'],
    Animals: ['Lion|Tiger', 'Dog|Wolf', 'Cat|Fox', 'Dolphin|Shark', 'Frog|Toad', 'Horse|Zebra', 'Crocodile|Lizard', 'Eagle|Owl', 'Rabbit|Hamster',
      'Bee|Wasp', 'Butterfly|Moth', 'Sheep|Goat', 'Camel|Llama', 'Penguin|Seagull', 'Bear|Panda'],
    Places: ['Beach|Swimming pool', 'Hospital|Pharmacy', 'School|University', 'Airport|Train station', 'Supermarket|Mall', 'Library|Bookstore',
      'Cinema|Theater', 'Zoo|Farm', 'Castle|Palace', 'Forest|Jungle', 'Desert|Beach', 'Hotel|Campsite', 'Stadium|Gym', 'Cave|Tunnel', 'Island|Ship'],
    Jobs: ['Doctor|Nurse', 'Chef|Baker', 'Pilot|Astronaut', 'Police officer|Detective', 'Firefighter|Lifeguard', 'Teacher|Principal', 'Dentist|Doctor',
      'Plumber|Electrician', 'Singer|Actor', 'Barber|Hairdresser', 'Waiter|Cashier', 'Taxi driver|Bus driver', 'Painter|Photographer', 'Judge|Lawyer', 'Farmer|Gardener'],
    Objects: ['Fork|Spoon', 'Pencil|Pen', 'Pillow|Blanket', 'Watch|Clock', 'Phone|Tablet', 'Backpack|Suitcase', 'Glasses|Sunglasses', 'Hammer|Screwdriver',
      'Cup|Glass', 'Broom|Mop', 'Candle|Lamp', 'Scissors|Knife', 'Kettle|Pot', 'Comb|Brush', 'Towel|Blanket'],
    Sports: ['Soccer|Rugby', 'Basketball|Volleyball', 'Tennis|Badminton', 'Surfing|Skateboarding', 'Skiing|Snowboarding', 'Boxing|Karate',
      'Swimming|Diving', 'Running|Cycling', 'Golf|Mini golf', 'Ice hockey|Field hockey', 'Chess|Checkers', 'Bowling|Billiards', 'Baseball|Cricket', 'Yoga|Pilates', 'Rowing|Sailing'],
    'Movies and TV': ['Star Wars|Star Trek', 'Harry Potter|The Lord of the Rings', 'Batman|Superman', 'Spider-Man|Iron Man', 'Frozen|Moana', 'Shrek|Madagascar',
      'Toy Story|Cars', 'The Simpsons|Family Guy', 'Friends|How I Met Your Mother', 'Tom and Jerry|Looney Tunes', 'Jurassic Park|King Kong', 'Up|Coco',
      'Finding Nemo|The Little Mermaid', 'Ice Age|Kung Fu Panda', 'Ghostbusters|Men in Black'],
    'Countries and cities': ['Brazil|Argentina', 'Spain|Portugal', 'France|Italy', 'Japan|China', 'Canada|United States', 'England|Ireland', 'Mexico|Peru',
      'Paris|London', 'New York|Los Angeles', 'Rome|Venice', 'Madrid|Barcelona', 'Tokyo|Seoul', 'Dubai|Las Vegas', 'Sydney|Hawaii', 'Berlin|Amsterdam'],
    School: ['Pencil case|Backpack', 'Exam|Homework', 'Math|Science', 'History|Geography', 'Teacher|Principal', 'Recess|Lunch break', 'Ruler|Calculator',
      'Notebook|Book', 'Chalk|Marker', 'Field trip|Summer camp', 'Library|Classroom', 'Glue|Tape', 'Map|Globe', 'Uniform|Costume', 'Bell|Alarm'],
    Body: ['Hand|Foot', 'Finger|Toe', 'Elbow|Knee', 'Eye|Ear', 'Mouth|Nose', 'Hair|Beard', 'Tooth|Tongue', 'Heart|Lungs', 'Wrist|Ankle',
      'Shoulder|Hip', 'Eyebrow|Eyelash', 'Cheek|Chin', 'Neck|Back', 'Brain|Stomach', 'Skin|Bones'],
    Home: ['Sofa|Bed', 'Shower|Bathtub', 'Window|Door', 'Table|Desk', 'Carpet|Doormat', 'Fan|Air conditioner', 'Fridge|Freezer', 'Garden|Balcony',
      'Washing machine|Dishwasher', 'Curtain|Blinds', 'Stairs|Elevator', 'Roof|Ceiling', 'Swing|Hammock', 'Chair|Stool', 'Lamp|Ceiling light'],
  };
  if (typeof module !== 'undefined') module.exports = PAIRS; else root.INTRUSO_PAIRS_EN = PAIRS;
})(this);
