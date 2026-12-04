'use strict';

// Word bank in English (same format as words.js). Universal categories only.
(function (root) {
  const WORDS = {
    Food: [
      'Pizza', 'Burger', 'Hot dog', 'Pancakes', 'Waffles', 'Spaghetti', 'Lasagna', 'Sushi', 'Tacos', 'Burrito', 'Fried chicken', 'French fries',
      'Ice cream', 'Chocolate', 'Popcorn', 'Donut', 'Cupcake', 'Cheesecake', 'Apple pie', 'Brownie', 'Cookie', 'Sandwich', 'Salad', 'Soup',
      'Omelette', 'Bacon', 'Cereal', 'Toast', 'Peanut butter', 'Cheese', 'Yogurt', 'Steak', 'Meatballs', 'Noodles', 'Dumplings', 'Croissant',
      'Bagel', 'Muffin', 'Lemonade', 'Milkshake', 'Hot chocolate', 'Watermelon', 'Banana', 'Strawberry', 'Pineapple', 'Mango', 'Grapes', 'Avocado',
    ],
    Animals: [
      'Dog', 'Cat', 'Lion', 'Tiger', 'Elephant', 'Giraffe', 'Zebra', 'Monkey', 'Gorilla', 'Panda', 'Koala', 'Kangaroo', 'Penguin', 'Dolphin',
      'Shark', 'Whale', 'Octopus', 'Crab', 'Turtle', 'Frog', 'Snake', 'Crocodile', 'Eagle', 'Owl', 'Parrot', 'Flamingo', 'Peacock', 'Chicken',
      'Cow', 'Pig', 'Horse', 'Sheep', 'Goat', 'Rabbit', 'Hamster', 'Squirrel', 'Fox', 'Wolf', 'Bear', 'Deer', 'Camel', 'Hippo', 'Rhino',
      'Bee', 'Butterfly', 'Spider', 'Ant', 'Bat',
    ],
    Places: [
      'Beach', 'Hospital', 'School', 'Airport', 'Supermarket', 'Library', 'Museum', 'Zoo', 'Park', 'Cinema', 'Restaurant', 'Bakery', 'Gym',
      'Swimming pool', 'Church', 'Castle', 'Farm', 'Forest', 'Desert', 'Mountain', 'Island', 'Jungle', 'Cave', 'Volcano', 'Bank', 'Prison',
      'Police station', 'Fire station', 'Train station', 'Bus stop', 'Hotel', 'Campsite', 'Stadium', 'Circus', 'Theme park', 'Mall', 'Office',
      'Kitchen', 'Bathroom', 'Garage', 'Attic', 'Basement', 'Lighthouse', 'Space station', 'Pirate ship', 'Submarine', 'Igloo', 'Haunted house',
    ],
    Jobs: [
      'Doctor', 'Nurse', 'Teacher', 'Firefighter', 'Police officer', 'Chef', 'Pilot', 'Astronaut', 'Farmer', 'Dentist', 'Lawyer', 'Judge',
      'Engineer', 'Architect', 'Scientist', 'Veterinarian', 'Plumber', 'Electrician', 'Mechanic', 'Carpenter', 'Painter', 'Photographer',
      'Journalist', 'Actor', 'Singer', 'Dancer', 'Magician', 'Clown', 'Waiter', 'Barber', 'Hairdresser', 'Baker', 'Butcher', 'Cashier',
      'Mail carrier', 'Taxi driver', 'Bus driver', 'Lifeguard', 'Gardener', 'Librarian', 'Programmer', 'Soldier', 'Sailor', 'Detective',
      'Tour guide', 'Coach', 'Referee', 'Zookeeper',
    ],
    Objects: [
      'Umbrella', 'Scissors', 'Hammer', 'Toothbrush', 'Mirror', 'Pillow', 'Blanket', 'Lamp', 'Clock', 'Key', 'Wallet', 'Backpack', 'Suitcase',
      'Glasses', 'Watch', 'Phone', 'Laptop', 'Camera', 'Headphones', 'Remote control', 'Candle', 'Broom', 'Bucket', 'Ladder', 'Rope',
      'Flashlight', 'Battery', 'Pencil', 'Eraser', 'Notebook', 'Stapler', 'Calculator', 'Spoon', 'Fork', 'Knife', 'Plate', 'Cup', 'Bottle',
      'Frying pan', 'Kettle', 'Fridge', 'Microwave', 'Toaster', 'Hairdryer', 'Comb', 'Soap', 'Towel', 'Balloon',
    ],
    Sports: [
      'Soccer', 'Basketball', 'Volleyball', 'Tennis', 'Baseball', 'American football', 'Golf', 'Swimming', 'Boxing', 'Karate', 'Judo',
      'Surfing', 'Skateboarding', 'Skiing', 'Snowboarding', 'Ice hockey', 'Figure skating', 'Cycling', 'Running', 'Marathon', 'Gymnastics',
      'Bowling', 'Table tennis', 'Badminton', 'Rugby', 'Cricket', 'Handball', 'Archery', 'Fencing', 'Climbing', 'Rowing', 'Sailing',
      'Diving', 'Wrestling', 'Horse riding', 'Chess', 'Darts', 'Billiards', 'Yoga', 'Formula 1', 'Motocross', 'Weightlifting',
    ],
    'Movies and TV': [
      'Star Wars', 'Harry Potter', 'Titanic', 'The Lion King', 'Frozen', 'Toy Story', 'Shrek', 'Finding Nemo', 'Spider-Man', 'Batman',
      'Superman', 'Avengers', 'Jurassic Park', 'Back to the Future', 'E.T.', 'Home Alone', 'The Simpsons', 'SpongeBob', 'Friends',
      'Stranger Things', 'Pokémon', 'Scooby-Doo', 'Tom and Jerry', 'Mickey Mouse', 'Cinderella', 'Aladdin', 'Moana', 'Coco', 'Up', 'Cars',
      'Minions', 'Kung Fu Panda', 'Ice Age', 'Madagascar', 'Pirates of the Caribbean', 'The Matrix', 'Rocky', 'Indiana Jones',
      'James Bond', 'Ghostbusters', 'The Wizard of Oz', 'King Kong',
    ],
    'Countries and cities': [
      'Brazil', 'Argentina', 'Mexico', 'Canada', 'United States', 'Japan', 'China', 'India', 'Australia', 'Egypt', 'France', 'Italy', 'Spain',
      'Germany', 'England', 'Portugal', 'Russia', 'Greece', 'Peru', 'Chile', 'Paris', 'London', 'New York', 'Tokyo', 'Rome', 'Madrid',
      'Lisbon', 'Rio de Janeiro', 'Buenos Aires', 'Mexico City', 'Los Angeles', 'Las Vegas', 'Dubai', 'Sydney', 'Cairo', 'Venice',
      'Amsterdam', 'Berlin', 'Moscow', 'Hong Kong', 'Hawaii', 'Miami',
    ],
    School: [
      'Teacher', 'Blackboard', 'Chalk', 'Desk', 'Backpack', 'Pencil case', 'Ruler', 'Glue', 'Homework', 'Exam', 'Report card', 'Recess',
      'Lunch box', 'Cafeteria', 'Principal', 'Classroom', 'Library', 'Gym class', 'Math', 'History', 'Geography', 'Science', 'Art class',
      'Music class', 'Spelling test', 'Field trip', 'School bus', 'Uniform', 'Graduation', 'Notebook', 'Dictionary', 'Globe', 'Map',
      'Microscope', 'Calculator', 'Highlighter', 'Bell', 'Locker', 'Detention', 'Summer vacation',
    ],
    'Body': [
      'Head', 'Hair', 'Eye', 'Ear', 'Nose', 'Mouth', 'Tooth', 'Tongue', 'Lips', 'Chin', 'Neck', 'Shoulder', 'Arm', 'Elbow', 'Hand',
      'Finger', 'Thumb', 'Nail', 'Chest', 'Back', 'Belly', 'Belly button', 'Leg', 'Knee', 'Foot', 'Toe', 'Heel', 'Ankle', 'Heart',
      'Brain', 'Lungs', 'Stomach', 'Bones', 'Skin', 'Eyebrow', 'Eyelash', 'Cheek', 'Forehead', 'Wrist', 'Hip',
    ],
    Home: [
      'Sofa', 'Bed', 'Table', 'Chair', 'Wardrobe', 'Bookshelf', 'Carpet', 'Curtain', 'Window', 'Door', 'Stairs', 'Roof', 'Chimney',
      'Fireplace', 'Garden', 'Fence', 'Mailbox', 'Doorbell', 'Sink', 'Shower', 'Bathtub', 'Toilet', 'Washing machine', 'Vacuum cleaner',
      'Iron', 'Fan', 'Air conditioner', 'TV', 'Couch cushion', 'Coat hanger', 'Laundry basket', 'Trash can', 'Doormat', 'Plant pot',
      'Picture frame', 'Alarm clock', 'Night light', 'Bunk bed', 'Hammock', 'Swing',
    ],
  };
  if (typeof module !== 'undefined') module.exports = WORDS; else root.INTRUSO_WORDS_EN = WORDS;
})(this);
