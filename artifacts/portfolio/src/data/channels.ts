import apexImage from "@/assets/apex-aslam-video.webp";
import apexFilm from "@/assets/channels/apex-aslam.mp4";
import apexLogo from "@/assets/channels/apex-aslam.webp";
import pagesFilm from "@/assets/channels/pages-of-impact.mp4";
import pagesLogo from "@/assets/channels/pages-of-impact.webp";
import pagesImage from "@/assets/pages-of-impact-video.webp";

export const channels = [
  {
    name: "Apex Aslam",
    tagline: "See how it really works.",
    description:
      "One question at a time about technology, money and the way people work, with sources and the other side of the argument.",
    url: "https://youtube.com/@apex_aslam",
    logo: apexLogo,
    film: apexFilm,
    video: {
      title: "Galti AI ki, paise company ke. Aisa kyun?",
      id: "ZmqAMaadgiI",
      image: apexImage,
    },
  },
  {
    name: "Pages of Impact",
    tagline: "Every page leaves a mark.",
    description:
      "One page from society, history or a book: what it changed then, and what it still changes today.",
    url: "https://youtube.com/@pagesofimpact",
    logo: pagesLogo,
    film: pagesFilm,
    video: {
      title: "Channel trailer",
      id: "OC8Oj40msS8",
      image: pagesImage,
    },
  },
];
