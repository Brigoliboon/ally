export interface BlogPost {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  href: string;
  content: string;
}

export const healthBlogPosts: BlogPost[] = [
  {
    id: 'mental-health-tips',
    imageSrc: "/blogs/mental-health.jpeg",
    imageAlt: "Mental health awareness",
    title: "5 Tips for Better Mental Health",
    excerpt: "Discover simple daily habits that can improve your mental wellbeing and reduce stress levels.",
    date: "Mar 20, 2026",
    author: "Dr. Sarah Chen",
    href: "/blog/mental-health-tips",
    content: `
      <p>Mental health is just as important as physical health, yet it often gets overlooked in our busy daily lives. Here are five evidence-based tips to help you maintain and improve your mental wellbeing:</p>

      <h2>1. Practice Mindfulness and Meditation</h2>
      <p>Taking just 10 minutes each day to practice mindfulness can significantly reduce stress and anxiety. Find a quiet space, focus on your breathing, and observe your thoughts without judgment. Apps and guided meditations can help beginners get started.</p>

      <h2>2. Maintain Social Connections</h2>
      <p>Strong relationships are crucial for mental health. Make time for family and friends, even if it's just a quick phone call or video chat. Social support provides emotional comfort and helps you feel valued and understood.</p>

      <h2>3. Prioritize Quality Sleep</h2>
      <p>Sleep and mental health are closely connected. Aim for 7-9 hours of quality sleep each night. Establish a regular sleep schedule, create a relaxing bedtime routine, and limit screen time before bed.</p>

      <h2>4. Stay Physically Active</h2>
      <p>Exercise releases endorphins, natural mood boosters that can help reduce symptoms of depression and anxiety. You don't need intense workouts—even a 30-minute walk can make a difference.</p>

      <h2>5. Seek Professional Help When Needed</h2>
      <p>There's no shame in asking for help. Mental health professionals can provide valuable tools and strategies for managing stress, anxiety, depression, and other challenges. Early intervention often leads to better outcomes.</p>

      <p>Remember, mental health is a journey, not a destination. Be patient with yourself and celebrate small victories along the way.</p>
    `,
  },
  {
    id: 'home-workouts',
    imageSrc: "/blogs/workout.jpg",
    imageAlt: "Fitness and exercise",
    title: "Quick Home Workouts for Busy Days",
    excerpt: "No gym? No problem. These 15-minute routines will keep you active even on your busiest days.",
    date: "Mar 18, 2026",
    author: "Mike Torres",
    href: "/blog/home-workouts",
    content: `
      <p>Finding time for exercise can be challenging, but staying active doesn't require hours at the gym. These quick, effective home workouts can be done in just 15 minutes with no equipment needed.</p>

      <h2>Morning Energizer (5 minutes)</h2>
      <p>Start your day with these simple movements:</p>
      <ul>
        <li>Jumping jacks - 30 seconds</li>
        <li>Arm circles - 30 seconds</li>
        <li>High knees - 30 seconds</li>
        <li>Torso twists - 30 seconds</li>
        <li>Stretching - 2 minutes</li>
      </ul>

      <h2>Quick HIIT Session (10 minutes)</h2>
      <p>Perform each exercise for 45 seconds, rest for 15 seconds:</p>
      <ul>
        <li>Burpees</li>
        <li>Mountain climbers</li>
        <li>Squats</li>
        <li>Push-ups</li>
        <li>Plank hold</li>
      </ul>
      <p>Repeat the circuit twice for a complete workout.</p>

      <h2>Tips for Success</h2>
      <p>Consistency matters more than duration. Even short bursts of activity throughout the day add up. Schedule your workouts like important meetings, and don't skip them.</p>
    `,
  },
  {
    id: 'budget-nutrition',
    imageSrc: "/blogs/nutrition.png",
    imageAlt: "Healthy nutrition",
    title: "Eating Well on a Budget",
    excerpt: "Learn how to prepare nutritious meals without breaking the bank. Healthy eating made simple.",
    date: "Mar 15, 2026",
    author: "Emma Wilson",
    href: "/blog/budget-nutrition",
    content: `
      <p>Eating healthy doesn't have to be expensive. With smart planning and strategic shopping, you can nourish your body well while staying within budget.</p>

      <h2>Shop Smart</h2>
      <p>Buy seasonal produce—it's cheaper and fresher. Purchase staples like rice, beans, and oats in bulk. Don't overlook frozen vegetables; they're just as nutritious as fresh and often more affordable.</p>

      <h2>Meal Planning</h2>
      <p>Plan your meals for the week before shopping. This reduces impulse buys and food waste. Cook in batches and freeze portions for busy days.</p>

      <h2>Protein on a Budget</h2>
      <p>Eggs, canned tuna, dried beans, and lentils are excellent affordable protein sources. They're versatile and can be used in countless recipes.</p>

      <h2>Simple, Nutritious Meals</h2>
      <p>Oatmeal with fruit for breakfast, bean and rice bowls for lunch, and vegetable stir-fries for dinner are all budget-friendly and healthy options.</p>
    `,
  },
  {
    id: 'sleep-habits',
    imageSrc: "/blogs/sleep.png",
    imageAlt: "Quality sleep",
    title: "Better Sleep Habits for a Healthier You",
    excerpt: "Transform your nights with these science-backed strategies for deeper, more restful sleep.",
    date: "Mar 12, 2026",
    author: "Dr. James Lee",
    href: "/blog/sleep-habits",
    content: `
      <p>Quality sleep is foundational to good health. Yet many of us struggle with falling asleep or staying asleep. Here's how to improve your sleep habits.</p>

      <h2>Establish a Sleep Schedule</h2>
      <p>Go to bed and wake up at the same time every day, even on weekends. This regulates your body's internal clock and helps you fall asleep more easily.</p>

      <h2>Create a Restful Environment</h2>
      <p>Keep your bedroom cool, dark, and quiet. Invest in a comfortable mattress and pillows. Consider blackout curtains or a white noise machine if needed.</p>

      <h2>Limit Screen Time</h2>
      <p>The blue light from phones, tablets, and computers can interfere with melatonin production. Avoid screens for at least an hour before bedtime.</p>

      <h2>Develop a Bedtime Routine</h2>
      <p>Wind down with relaxing activities like reading, taking a warm bath, or practicing gentle stretches. This signals to your body that it's time to sleep.</p>

      <h2>Avoid Stimulants</h2>
      <p>Limit caffeine and nicotine, especially in the afternoon and evening. These substances can stay in your system for hours and disrupt sleep.</p>
    `,
  },
  {
    id: 'meditation-guide',
    imageSrc: "/blogs/meditation.jpeg",
    imageAlt: "Meditation practice",
    title: "Mindfulness Meditation for Beginners",
    excerpt: "Start your meditation journey with this beginner-friendly guide to mindfulness and inner peace.",
    date: "Mar 10, 2026",
    author: "Lisa Park",
    href: "/blog/meditation-guide",
    content: `
      <p>Meditation is a powerful tool for reducing stress and increasing self-awareness. If you're new to meditation, this guide will help you get started.</p>

      <h2>What is Mindfulness?</h2>
      <p>Mindfulness means paying attention to the present moment without judgment. It's about observing your thoughts and feelings as they arise, without getting caught up in them.</p>

      <h2>Getting Started</h2>
      <p>Find a quiet, comfortable space. Sit with your back straight but not rigid. Close your eyes or soften your gaze. Focus on your natural breath.</p>

      <h2>Basic Breathing Meditation</h2>
      <p>1. Sit comfortably and close your eyes<br>
      2. Notice your breath—feel the air entering and leaving your nostrils<br>
      3. When your mind wanders (and it will), gently bring attention back to your breath<br>
      4. Start with 5 minutes and gradually increase</p>

      <h2>Common Challenges</h2>
      <p>A wandering mind is normal—the practice is in noticing and returning to your breath. Don't judge yourself. Be patient and consistent.</p>

      <h2>Benefits of Regular Practice</h2>
      <p>Regular meditation can reduce stress, improve focus, enhance emotional regulation, and promote overall wellbeing. Even a few minutes daily can make a difference.</p>
    `,
  },
];
