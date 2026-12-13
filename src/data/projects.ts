export type CaseStudySection = {
  title: string;
  content: string[];
  images?: string[];
  /** External links listed under the content (each needs an entry in linkPreviews.ts). */
  links?: { label: string; href: string }[];
};

export type CaseStudy = {
  subtitle: string;
  overview: string;
  heroImages?: string[];
  /** Skip the project image above the overview. */
  hideCover?: boolean;
  sections: CaseStudySection[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  url: string;
  /** Show the "View full case study on Behance" button on the project page */
  showBehanceButton?: boolean;
  image: string;
  /** One-line result shown on the home page's featured cards. */
  outcome?: string;
  /** When the project was done, e.g. "April 2023"; shown quietly on the project page. */
  date?: string;
  caseStudy?: CaseStudy;
};

export const visibleProjects: Project[] = [
  {
    id: "kirana-points",
    date: "October 2025",
    title: "Kirana Points",
    description: "A loyalty points system for retail kirana stores.",
    url: "https://www.behance.net/gallery/236191079/Kirana-Points-Case-Study",
    image: "/images/projects/kirana-points/Thumbnail2.png",
    outcome: "Turned points, tiers and rewards into one glanceable dashboard that nudges repeat visits.",
    caseStudy: {
      subtitle: "A loyalty program for \"Bharat Kiranawalas\"",
      overview: "Kirana Points is designed to help users understand their loyalty progress clearly while encouraging repeat purchases through visible rewards, milestones, and a simple everyday rewards loop.",
      sections: [
        {
          title: "Landing Page - Top half",
          content: [
            "This screen is the main dashboard of Kirana Points, designed for clarity and motivation. The profile badge reinforces the user’s tier status, helping them understand their current level at a glance.",
            "The points balance is placed prominently at the center so progress is immediately visible. The small badge showing the points earned in the last few days creates a sense of momentum and encourages continued engagement.",
          ],
          images: ["/images/projects/kirana-points/Landing page - top half.png"],
        },
        {
          title: "Landing Page - Bottom half",
          content: [
            "The main actions on this screen are to claim rewards, track milestones, and continue purchases to keep earning more points. Social proof is built into the rewards section by showing nearby users who have already won rewards, which nudges the user to take similar action.",
            "The milestone section highlights progress when the user is close to achieving a target. If the user has recently reached a milestone, that status is shown to reinforce a sense of achievement. The \"See Progress\" CTA leads to the rewards section, since that screen also reflects progress clearly.",
            "The bonus points area promotes streaks and incentivizes continued purchases. The primary CTA, \"Earn More,\" directs users to the purchase flow, keeping the action simple and focused. Since the actions are positioned within thumb reach, the interface remains fast and convenient.",
          ],
          images: ["/images/projects/kirana-points/landing page - bottom half.png"],
        },
        {
          title: "Rewards Page",
          content: [
            "The rewards section primarily presents the gifts, cashback, and benefits available at each stage. Users can reach this page either through the rewards area or from the milestone section on the landing page.",
            "The progress line and current points badge clearly show how far the user is from the next reward tier. As they reach the required points, the corresponding reward becomes available to claim. This creates a strong sense of progress and next-step motivation.",
            "If a reward is already claimed, the status is clearly shown for transparency. Rewards that are not yet available remain visible but disabled, encouraging the user to keep going. The design keeps a single primary action in view to make the reward claim flow straightforward.",
          ],
          images: ["/images/projects/kirana-points/rewards.png"],
        },
        {
          title: "Icons",
          content: [
            "The icon set uses Lucide.dev line icons to create visual contrast without overwhelming the content. This keeps the interface clean while still making key actions and status cues easy to recognize.",
            "The consistency, clarity, and availability of the icon pack made it a practical choice for a loyalty product that needs to feel modern, clear, and easy to use on a daily basis.",
          ],
          images: ["/images/projects/kirana-points/Icons.png"],
        },
      ],
    },
  },
  {
    id: "habit-box",
    date: "July 2025",
    title: "Habit Box",
    description: "A digital product for building and tracking daily habits.",
    url: "https://www.behance.net/gallery/236186923/Habit-Box-Case-Study",
    image: "/images/projects/habit-box/hero-home.png",
    outcome: "Kept daily tracking light by splitting habits, stats and reminders into focused views.",
    caseStudy: {
      subtitle: "A habit tracker app",
      overview: "Habit box is designed to provide users with a tool that not only tracks their daily habits but also motivates and encourages them to stay consistent.",
      heroImages: [
        "/images/projects/habit-box/hero-home.png",
        "/images/projects/habit-box/hero-reminders.png",
        "/images/projects/habit-box/hero-new-habit.png",
      ],
      sections: [
        {
          title: "Information Sorting",
          content: [
            "In the navigation bar, I've categorized the list of habits and stats into separate sections because both of those have the opportunity to show in a very detailed manner and to avoid information overload in the home page.",
            "Stats has both my performance and leaderboard. My performance indicates the milestones, achievements, failures and stats of the user's habit forming journey. Leaderboard is the comparison of users with other users of the app to let know how well the goals are being achieved.",
            "In the homepage, the top card serves as a dynamic component. This will show the top milestones of the user in a positive scenario. In a negative scenario, it will display tricks and quotes to motivate users to be consistent in habit forming goals.",
            "Reminders as a separate section will display only the current hour's tasks in the homepage. On swiping up this section, this will become a full screen and the entire day with all the reminders of the day will be displayed. The CTA to add a new reminder is at the thumb's reach.",
            "CTA is to add a new habit and is just above the navigation bar within thumb's reach. This is because adding a new habit is the primary action in the app and the user needs to find it readily.",
          ],
          images: ["/images/projects/habit-box/2.png"],
        },
        {
          title: "Simplifying Habit Management",
          content: [
            "Daily habits: A reminder is added at defined intervals while creating the habit itself. To track the overall habit, the reminders can be tracked day-wise. The thought behind this is to break a major task into small chunks, make those as goals and track them to understand the overall progress. Also, this will make the chances of forming a routine more.",
            "Track daily: A separate section for tracking is made so that the user will track the overall habits there. Users can also track the contribution to the overall goal through the reminder card. This will indicate the progress of the current reminder task to the overall habit forming. The thought behind this is to make the user focus on current tasks instead of worrying about the whole journey everyday.",
            "Manage reminders: On clicking the reminder card, users can be directly landed into that specific habit page. There, users can edit the reminders frequency, goals, and also see some stats specific to it. This is to make sure that the user can easily change the reminders whenever needed.",
          ],
          images: ["/images/projects/habit-box/10.png"],
        },
        {
          title: "Visualise Progress",
          content: [
            "Progress bars: Each reminder card will have a progress bar. This will indicate the contribution made till current time to the overall habit forming journey. This will reinforce the users will power to be consistent and not to break the progress.",
            "A circular progress bar is present at the right corner of the reminders section. This will indicate the progress of all the habits in that current day. This will make sure the users have a visibility of a day's progress in addition to habit-wise progress.",
          ],
          images: [
            "/images/projects/habit-box/3.png",
            "/images/projects/habit-box/4.png",
            "/images/projects/habit-box/5.png",
          ],
        },
        {
          title: "Motivate, Engage and Give Sense of Achievement",
          content: [
            "Top section of homepage: This will be dynamic based on the scenario. If the user is not performing well, a quote / trick to keep consistent habits will appear. This will inspire the user to put steps towards a habit. If performing well, the user's top stats of the week will appear. This will give the user a sense of achievement and boosts the engagement with a habit. In this case, there will be an option to share with friends. The thought behind it is: announcing in social media will likely make the user take up the habit more often.",
            "Progress Bars: At reminders, if the habit is near to completion, the progress bar will indicate the remaining journey while highlighting the completed journey. If it is just started, then the progress of the completed journey is only highlighted instead of indicating there's a lot to complete. This will keep the user's spirits high.",
            "Streak: At reminders, streak is mentioned if the user is consistent with that habit. This indication will make the user keep continuing the habit more likely.",
            "Leaderboard: Leaderboard is comparing the current user's stats with other users and ranking. For example, if the user is said to be among the 5% club, this will increase the chances of taking up the habit more. The thought behind this is: social comparison theory - user values personal worth more when compared to others.",
          ],
          images: ["/images/projects/habit-box/6.png", "/images/projects/habit-box/7.png", "/images/projects/habit-box/8.png"],
        },
        {
          title: "Adding New Habits",
          content: [
            "New habits can be added from the homepage itself, by the click of CTA. On clicking the CTA, a chat interface opens up where the user can type the habit goal and the app will figure out the name of the habit, reminder frequency and target days. To be more accessible, a facility to enter the habit goal through audio also exists here. The decision of the chat interface is taken to minimize the user inputs and make the experience better.",
          ],
          images: ["/images/projects/habit-box/9.png"],
        },
        {
          title: "Focus and Less Clutter",
          content: [
            "To decrease the cognitive and visual load, only the needed information is shown on the screen. For example, in the reminders only current hour reminders are shown and users can check them easily from there to mark as finished. Same way, only the current hour's reminders are highlighted when viewing the entire day's reminders too.",
          ],
        },
        {
          title: "Easy to Understand",
          content: [
            "From adding new habits via chat and audio interfaces, progress bars to viewing and editing reminders, every component is made from the most familiar interface elements and making it easily understandable without much training.",
          ],
        },
        {
          title: "Delightful and Modern Interface",
          content: [
            "A clean and modern looking interface makes users use the app more frequently thereby increasing the opportunity to engage with the habits. Purple color is associated with royalty and white with blurred colors in the background gives a delightful feel. Combined together, will give the app a more modern visual.",
          ],
        },
      ],
    },
  },
  {
    id: "wallet-genz",
    date: "April 2023",
    title: "Tally",
    description: "A digital wallet for Gen Z, designed as part of a design challenge.",
    url: "https://www.behance.net/gallery/168678339/Wallet-for-Gen-Z",
    image: "/images/projects/wallet-genz/home.png",
    outcome: "Reimagined the everyday digital wallet around how Gen Z users spend and save.",
    caseStudy: {
      subtitle: "A digital wallet for Gen Z",
      hideCover: true,
      overview: "This is a design challenge I took on as an assignment. The brief: one of our clients, an Australian bank, asked us to put together a team to launch a new wallet tailored to Generation Z (people born between the mid-to-late 1990s and the 2010s). Their goal is to capture the younger generation of users they are not reaching today. I called the app Tally: it lets first-time earners pay quickly and keep a tally of where their money goes.",
      sections: [
        {
          title: "Who are the users?",
          content: [
            "Gen Z makes up 20% of the Australian population. These tech-savvy users were born between 1998 and 2010; most are teenagers and young adults who are students or have just started earning.",
            "This generation has the highest literacy rate of all, and is expected to make up 27% of the Australian workforce by 2025.",
          ],
        },
        {
          title: "Persona",
          content: [
            "I couldn’t find real Australian users to interview, so this persona is based on internet research.",
          ],
          images: ["/images/projects/wallet-genz/persona.png"],
        },
        {
          title: "Why these users?",
          content: [
            "Reach: they are easy to reach through the internet and social media.",
            "Adaptability: they are comfortable exploring new apps and technologies, and can quickly become recurring users.",
            "Opportunity: they have just started earning. Gaining their trust now increases the chances of long-term customer retention.",
          ],
        },
        {
          title: "Redefining the problem",
          content: [
            "Money and transactions are an indispensable part of life, and thousands of payments happen every day. With rising literacy and more people earning, making payments as seamless and quick as possible can mean less frustration and more productivity.",
            "Starting to earn is an exciting period in a person’s life, but it also brings the challenge of managing income and expenses. Keeping track of where the money goes is hard.",
            "Gen Z is mostly tech-savvy and likely to own a smartphone. A mobile app makes the bank reachable and accessible to most of the target audience, and could grow the bank’s customer base.",
          ],
        },
        {
          title: "Ideas and prioritization",
          content: [
            "1. Handle payments with NFC and QR scan, to pay businesses or contacts.",
            "2. Build a smart watch app for payments.",
            "3. Track expense categories and show insights like the most-spent categories.",
            "4. Find deals and coupons for the most-spent category.",
            "5. Educate users about financial investments and methods through carousels or short videos.",
            "I plotted each idea by impact against effort to decide what goes into the first release.",
          ],
          images: ["/images/projects/wallet-genz/prioritization.png"],
        },
        {
          title: "User tasks",
          content: [
            "After prioritizing features, and based on my own experience, I chose these core tasks for the MVP. More user research and conversations with developers about effort would be needed to finalize them.",
            "Payments: through contact, NFC, QR code, card and bank transfer.",
            "Transaction history and expenses: spending insights and trends over time.",
          ],
        },
        {
          title: "Information architecture",
          content: [
            "The app is organised around a home screen with an expenses card, send and receive money, bills and a profile, plus a navigation bar for home, transaction history and coupons. Onboarding goes from the splash screen through login or sign-up and OTP to setting an app lock.",
          ],
          images: [
            "/images/projects/wallet-genz/ia-app.jpg",
            "/images/projects/wallet-genz/ia-onboarding.jpg",
          ],
        },
        {
          title: "Wireframes",
          content: [
            "Paper sketches of onboarding, app lock, home, profile, expenses, transactions and coupons, followed by the send-money flow from choosing a method to the success screen.",
          ],
          images: [
            "/images/projects/wallet-genz/wireframes-1.png",
            "/images/projects/wallet-genz/wireframes-2.png",
          ],
        },
        {
          title: "Home and sending money",
          content: [
            "The home screen leads with a “Know your money” card showing this month’s expenses and the most-spent category, followed by send, receive and pay bills, and frequent transactions. Money can be sent by mobile number, QR scan, card or bank transfer.",
          ],
          images: [
            "/images/projects/wallet-genz/home.png",
            "/images/projects/wallet-genz/send-mobile.png",
            "/images/projects/wallet-genz/send-qr.png",
          ],
        },
        {
          title: "Payment",
          content: [
            "Enter the amount, confirm the account it’s sent from, and follow the payment through processing to a success screen with the transaction time, ID and a share option.",
          ],
          images: [
            "/images/projects/wallet-genz/payment.png",
            "/images/projects/wallet-genz/sending.png",
            "/images/projects/wallet-genz/success.png",
          ],
        },
        {
          title: "Transactions and expenses",
          content: [
            "Transactions are grouped by day. The expenses screen breaks spending down by category for the week, month or year, compares it with the previous period and highlights where most of the money goes.",
          ],
          images: [
            "/images/projects/wallet-genz/transactions.png",
            "/images/projects/wallet-genz/expenses.png",
          ],
        },
        {
          title: "How to measure success?",
          content: [
            "To consider this solution a success, I would agree quantitative targets with the Product Manager for these questions:",
            "Task success rate: how many users successfully complete transactions with the app?",
            "Engagement: how often do users pay with the app, and how often do they explore their expense history and insights?",
            "Conversion: what percentage of users visit the insights page?",
            "Net promoter score: how many users recommend the app on social media?",
          ],
        },
        {
          title: "References",
          content: [],
          links: [
            { label: "GWI: What Gen Z really think", href: "https://blog.gwi.com/chart-of-the-week/what-gen-z-really-think/" },
            { label: "Deloitte Australia: Millennial Survey", href: "https://www2.deloitte.com/au/en/pages/about-deloitte/articles/millennial-survey.html" },
            { label: "Illustrations: Streamline, Brooklyn set", href: "https://app.streamlinehq.com/illustrations/illustrations-brooklyn" },
          ],
        },
      ],
    },
  },
];

export const archivedProjects: Project[] = [
  {
    id: "clean-chef",
    title: "Clean Chef",
    description: "A clean, modern interface for a culinary application.",
    url: "https://www.behance.net/gallery/109574379/Clean-Chef",
    image: "/images/projects/clean-chef.png",
  },
  {
    id: "blinkers-website",
    title: "Blinkers - Website",
    description: "Website presentation for the Blinkers road travel app.",
    url: "https://www.behance.net/gallery/90383485/Website-presentation-for-Blinkers-app",
    image: "/images/projects/blinkers-website.png",
  },
  {
    id: "blinkers-android",
    title: "Blinkers - Android",
    description: "Android app design for the Blinkers travel platform.",
    url: "https://www.behance.net/gallery/90383273/Android-app-presentation-for-Blinkers",
    image: "/images/projects/blinkers-android.png",
  },
  {
    id: "blinkers-ios",
    title: "Blinkers - iOS",
    description: "iOS app presentation for the Blinkers travel platform.",
    url: "https://www.behance.net/gallery/90380185/iOS-app-presentation-for-Blinkers",
    image: "/images/projects/blinkers-ios.png",
  },
  {
    id: "blinkers-case-study",
    title: "Blinkers - UX Case Study",
    description: "UX case study solving common road travel challenges.",
    url: "https://www.behance.net/gallery/90381273/Blinkers-UX-Case-Study",
    image: "/images/projects/blinkers-case-study.png",
  },
];

export const projects = visibleProjects;
