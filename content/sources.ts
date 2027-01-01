/**
 * Published sources for every fact on the site.
 * Citation numbers follow this list order, so new sources should be added at the end.
 */

/** One numbered source on the Sources page. */
export type Source = { id: string; title: string; publisher: string; date: string; href: string }

/** Official places to send people. We link out; we never copy or imitate them. */
export const official = {
  sts: { href: "https://sts.ug.edu.gh", label: "UG Student Portal (STS)" },
  ug: { href: "https://www.ug.edu.gh", label: "University of Ghana website" },
  aad: { href: "https://www.ug.edu.gh/aad/", label: "UG Academic Affairs Directorate" },
  allocationNotice: {
    href: "https://www.graphic.com.gh/news/education/ug-warns-against-fraud-ahead-of-random-room-allocation-for-freshers-on-january-12.html",
    label: "Graphic Online: UG notice on random room allocation for freshers (Jan 2026)",
  },
}

/** The numbered source list. Ids are what Cite uses; the array order is the printed number. */
export const sources: Source[] = [
  {
    id: "cloth",
    title: "Jean Nelson Aka Hall Launch Hall Cloth",
    publisher: "University of Ghana",
    date: "7 Nov 2014",
    href: "https://old1.ug.edu.gh/node/7306",
  },
  {
    id: "halls",
    title: "A brief description of the various halls",
    publisher: "University of Ghana, Students",
    date: "undated",
    href: "https://www.ug.edu.gh/students/node/89",
  },
  {
    id: "gna",
    title: "University of Ghana inaugurates hall in honour of first female graduate",
    publisher: "Ghana News Agency via Modern Ghana",
    date: "Jan 2012",
    href: "https://www.modernghana.com/news/372972/university-of-ghana-inaugurates-hall-in-honour-of-first-fema.html",
  },
  {
    id: "graphic2013",
    title: "Changing face of the University of Ghana, Legon",
    publisher: "Graphic Online",
    date: "16 Jul 2013",
    href: "https://www.graphic.com.gh/news/general-news/changing-face-of-the-university-of-ghana-legon.html",
  },
  {
    id: "rose",
    title: "Refurbished Conference Room at the Jean Nelson Hall Commissioned",
    publisher: "University of Ghana",
    date: "15 Jul 2024",
    href: "https://ug.edu.gh/node/602",
  },
  {
    id: "fans",
    title: "MP for Ayawaso West Wuogon Makes Donation to Jean Nelson Aka Hall",
    publisher: "University of Ghana",
    date: "26 Aug 2016",
    href: "https://lawlibrary.ug.edu.gh/node/8019",
  },
  {
    id: "ugel",
    title: "Jean Nelson Aka Hall",
    publisher: "University of Ghana Enterprise Limited (UGEL)",
    date: "undated",
    href: "https://ugel.com.gh/project/jean-nelson-aka-hall/",
  },
  {
    id: "standout",
    title: "Jean Nelson Aka Hall unveils itinerary for \"Stand Out\" Hall Week celebration",
    publisher: "NY DJ Live",
    date: "undated",
    href: "https://www.nydjlive.com/jean-nelson-aka-hall-unveils-itinerary-for-stand-out-hall-week-celebration/",
  },
  {
    id: "lpg",
    title: "Ghana Cylinder Manufacturing Company promotes LPG safety during Jean Nelson Hall Week",
    publisher: "Ghana Cylinder Manufacturing Company",
    date: "undated",
    href: "https://ghanacylinder.gov.gh/ghana-cylinder-manufacturing-company-promotes-lpg-safety-during-jean-nelson-hall-week-celebration-at-university-of-ghana-legon/",
  },
  {
    id: "citi2024",
    title: "UG students decry poor state of halls despite $16m renovation",
    publisher: "Citi Newsroom",
    date: "May 2024",
    href: "https://citinewsroom.com/2024/05/ug-students-decry-poor-state-of-halls-despite-16m-renovation/",
  },
  {
    id: "fees2526",
    title: "UGEL hostels: charges per semester, 2025/26",
    publisher: "University of Ghana, Academic Affairs",
    date: "2025/26",
    href: "https://www.ug.edu.gh/aad/sites/academic.ug.edu.gh/files/2025-12/2025_26_UGEL_HOSTELS_Fees_0.pdf",
  },
  {
    id: "alloc",
    title: "UG warns against fraud ahead of random room allocation for freshers on January 12",
    publisher: "Graphic Online",
    date: "5 Jan 2026",
    href: official.allocationNotice.href,
  },
  {
    id: "aad",
    title: "Further information on on-campus accommodation (freshmen)",
    publisher: "University of Ghana, Academic Affairs",
    date: "2020/21 edition",
    href: "https://lawlibrary.ug.edu.gh/node/280",
  },
]
