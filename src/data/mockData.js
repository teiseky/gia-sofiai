import TikTok1 from '../assets/TikTok1.png';
import TikTok2 from '../assets/TikTok2.png';
import TikTok3 from '../assets/TikTok3.png';
import TikTok4 from '../assets/TikTok4.png';

export const mockUser = {
  name: "Peng Mendoza",
  username: "@peng.mendoza",
  bio: "Financial Truths & Real Talk | Entrepreneur",
  profilePic: TikTok1,
  posts: 142,
  likes: "1.2M",
  shares: "85K",
  followers: "240K",
  averageViews: "45.2K",
  avgViewsExplanation: "+12% compared to last month. Your content reach is highly stable.",
  engagementRate: "4.8%",
  engRateExplanation: "Top 5% in your niche. Driven heavily by saves and shares.",
  hookScore: "7.8/10",
  hookScoreExplanation: "Consistently strong. Your controversial hooks perform best."
};

export const mockVideos = [
  {
    id: 1,
    title: "Dedma Lang Dapat Sa Mga Walang Kwentang Opinyon!",
    views: 2131,
    likes: 71,
    shares: 7,
    saves: 6,
    comments: 1,
    hookType: "Controversy",
    hookScore: 8,
    engagementRate: 3.99,
    trigger: "Relatability",
    pacing: "Static",
    textOverlay: "Dedma Lang Dapat Sa Mga Walang Kwentang Opinyon!",
    spokenHook: "Mag-ingat ka rin sa mga opinyon ng mga tao. Kasi madali lang magsalita. Mura lang.",
    visualElements: "[creator directly addressing camera] [sitting on a couch] [maroon jacket] [simple background]",
    spokenHookAnalysis: "The creator immediately advises viewers to 'be careful with people's opinions', stating that 'it's easy to speak, and it's cheap'. This directly introduces the topic of discerning opinions, reinforcing the bold statement.",
    whyItWorks: "The bold, confrontational text overlay instantly captures attention with a strong, relatable statement about ignoring useless opinions, while the creator's direct address establishes the video's controversial yet practical advice.",
    improvement: "To enhance engagement, the creator could start with a quick visual montage of common annoying scenarios where unsolicited opinions are given.",
    commentInsights: "The single emotional comment suggests a positive general sentiment towards the creator or topic but doesn't offer specific insights into viewer engagement drivers.",
    thumbnail: TikTok1
  },
  {
    id: 2,
    title: "Akala mo sapat na ginagawa mo para yumaman? Mali ka.",
    views: 22100,
    likes: 1200,
    shares: 450,
    saves: 800,
    comments: 30,
    hookType: "Shock",
    hookScore: 9,
    engagementRate: 11.2,
    trigger: "Curiosity",
    pacing: "Fast",
    textOverlay: "Ang Boring Mong Tao Pag Wala Kang Alam",
    spokenHook: "Ang boring mong tao pag wala kang alam.",
    visualElements: "[close up face] [bold red text] [dynamic zoom]",
    spokenHookAnalysis: "Direct attack on common financial advice creates immediate cognitive dissonance.",
    whyItWorks: "Challenges the norm. Viewers stay to find out what they should do instead of just saving.",
    improvement: "Add a visual graphic of a declining line chart in the background for the first 2 seconds.",
    commentInsights: "Comments are heavily divided, sparking a debate which fueled the algorithm.",
    thumbnail: TikTok2
  },
  {
    id: 3,
    title: "Why You're Losing Money on 'Safe' Investments",
    views: 85400,
    likes: 12400,
    shares: 3200,
    saves: 5100,
    comments: 890,
    hookType: "Educational",
    hookScore: 9.5,
    engagementRate: 25.2,
    trigger: "Fear of Missing Out",
    pacing: "Fast",
    textOverlay: "Your bank is robbing you legally.",
    spokenHook: "If your money is sitting in a traditional savings account, you are actively losing purchasing power every single day.",
    visualElements: "[holding cash] [screen recording of bank app] [fast cuts]",
    spokenHookAnalysis: "Combines an aggressive text overlay with a logical, universally feared outcome (losing money) to ensure high retention.",
    whyItWorks: "It provides immediate value by challenging a universally accepted 'safe' behavior, pushing viewers to seek the solution.",
    improvement: "The call to action at the end could be stronger. Tell them exactly which video to watch next.",
    commentInsights: "High number of questions regarding specific alternative investments, showing strong intent and trust.",
    thumbnail: TikTok3
  },
  {
    id: 4,
    title: "My Biggest Business Mistake Cost Me ₱1M",
    views: 45200,
    likes: 6200,
    shares: 850,
    saves: 1200,
    comments: 420,
    hookType: "Storytelling",
    hookScore: 8.5,
    engagementRate: 19.1,
    trigger: "Vulnerability",
    pacing: "Moderate",
    textOverlay: "I lost ₱1,000,000 so you don't have to.",
    spokenHook: "Two years ago, I made a single decision that wiped out a million pesos from my bank account in 48 hours.",
    visualElements: "[looking down] [somber lighting] [office background]",
    spokenHookAnalysis: "The specific large number (₱1M) combined with a specific timeframe (48 hours) creates intense curiosity.",
    whyItWorks: "Vulnerability builds trust. People love learning from massive failures more than they like hearing about successes.",
    improvement: "Pacing drags slightly in the middle. Cut out the 10-second tangent about the supplier.",
    commentInsights: "Overwhelmingly positive and supportive comments, increasing community loyalty.",
    thumbnail: TikTok4
  }
];

export const mockChatHistory = [
  {
    role: "user",
    content: "Why did my last video flop?"
  },
  {
    role: "gia",
    content: "Your hook didn't create immediate curiosity. Most viewers left within the first 3 seconds because the pacing was too slow and the text overlay was hard to read."
  },
  {
    role: "user",
    content: "What should I post next?"
  },
  {
    role: "gia",
    content: "Try opinion-based hooks. Your audience responds strongly to relatable frustration content, especially regarding unsolicited advice."
  }
];
