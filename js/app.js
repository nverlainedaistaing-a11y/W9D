
// W9D - JavaScript Arrays, Objects and Loops

// Initialize an array containing 10 tweet objects
let tweets = [
    {
        tweet: "Learning JavaScript is exciting!",
        username: "Alex",
        created_at: "12-01-2026",
        age: 25
    },
    {
        tweet: "I love playing video games.",
        username: "Emma",
        created_at: "12-02-2026",
        age: 15
    },
    {
        tweet: "Working on my new website.",
        username: "Daniel",
        created_at: "12-03-2026",
        age: 30
    },
    {
        tweet: "School was fun today!",
        username: "Sophia",
        created_at: "12-04-2026",
        age: 16
    },
    {
        tweet: "Enjoying the winter in Edmonton.",
        username: "Michael",
        created_at: "12-05-2026",
        age: 28
    },
    {
        tweet: "I finished my homework.",
        username: "Olivia",
        created_at: "12-06-2026",
        age: 14
    },
    {
        tweet: "Today is my 18th birthday!",
        username: "James",
        created_at: "12-07-2026",
        age: 18
    },
    {
        tweet: "Football is my favorite sport.",
        username: "Lucas",
        created_at: "12-08-2026",
        age: 17
    },
    {
        tweet: "Building my first mobile application.",
        username: "Sarah",
        created_at: "12-09-2026",
        age: 32
    },
    {
        tweet: "Excited about the school holidays!",
        username: "Noah",
        created_at: "12-10-2026",
        age: 13
    }
];

// Display tweets from users aged 18 and above
console.log("=== USERS AGED 18 AND ABOVE ===");

// Initialize the while loop counter
let i = 0;

// Iterate through the tweets array using a while loop
while (i < tweets.length) {

    // Check if the user is at least 18 years old
    if (tweets[i].age >= 18) {

        // Print the tweet, username and creation date
        console.log(
            tweets[i].tweet,
            tweets[i].username,
            tweets[i].created_at
        );
    }

    // Increment the counter
    i++;
}

// Display tweets from users under 18
console.log("=== USERS UNDER 18 ===");

// Iterate through the tweets array using a for loop
for (let j = 0; j < tweets.length; j++) {

    // Check if the user is under 18 years old
    if (tweets[j].age < 18) {

        // Print the tweet, username and creation date
        console.log(
            tweets[j].tweet,
            tweets[j].username,
            tweets[j].created_at
        );
    }
}
