import { 
  people01, 
  people02, 
  people03, 
  facebook, 
  instagram, 
  linkedin, 
  twitter, 
  send, 
  shield, 
  star
} from "../assets";

export const navLinks = [
  {
    id: "home",
    title: "Home",
  },
  {
    id: "users",
    title: "Users",
  },
  {
    id: "owners",
    title: "Owners",
  },
  {
    id: "login",
    title: "Login",
  },
];

export const features = [
  {
    id: "feature-1",
    icon: star,
    title: "Quick & Easy Booking",
    content:
      "Schedule your haircut or beauty treatment in just a few clicks, anytime and anywhere.",
  },
  {
    id: "feature-2",
    icon: shield,
    title: "Secure Appointments",
    content:
      "We ensure your personal information is safe and all your bookings are confirmed instantly.",
  },
  {
    id: "feature-3",
    icon: send,
    title: "Reminders & Updates",
    content:
      "Get timely reminders and notifications so you never miss an appointment again.",
  },
];


export const feedback = [
  {
  id: "feedback-1",
  content:
    "Booking my haircut online is so much easier now! I can see available slots and pick the one that works for me without calling the salon.",
  name: "Jane Doe",
  title: "User",
  img: people01,
},
{
  id: "feedback-2",
  content:
    "As a regular client, I love that I get reminders before my appointment. No more missed bookings or confusion about the time.",
  name: "John Doe",
  title: "User",
  img: people02,
},
{
  id: "feedback-3",
  content:
    "This platform helped me organize my schedule and manage multiple clients every day without stress. Everything is in one place.",
  name: "John Doe",
  title: "Barber",
  img: people03,
},
{
  id: "feedback-4",
  content:
    "Since we started using this booking system, we’ve had fewer cancellations and more happy customers. It’s a game changer for our salon.",
  name: "Jane Doe",
  title: "Salon Owner",
  img: people01,
},

];



export const footerLinks = [
  {
    title: "Useful Links",
    links: [
      {
        name: "Home",
      
      },
      {
        name: "Pricing",
     
      },
      {
        name: "FAQ",
      
      },
      {
        name: "Privacy Policy",
       
      },
      {
        name: "Terms & Services",
       
      },
    ],
  },
  {
    title: "Community",
    links: [
      {
        name: "Help Center"
      
      },
      {
        name: "Contact us"
    
      },
      {
        name: "Blog"
    
      },
      {
        name: "Careers"
      }
    ],
  },
  {
    title: "Salon owners",
    links: [
      {
        name: "CRM",
       
      },
      {
        name: "Become a Partner",
        
      },
      {
        name: "Support",
       
      }
    ],
  },
];

export const socialMedia = [
  {
    id: "social-media-1",
    icon: instagram,
    link: "https://www.instagram.com/",
  },
  {
    id: "social-media-2",
    icon: facebook,
    link: "https://www.facebook.com/",
  },
  {
    id: "social-media-3",
    icon: twitter,
    link: "https://www.twitter.com/",
  },
  {
    id: "social-media-4",
    icon: linkedin,
    link: "https://www.linkedin.com/",
  },
];

