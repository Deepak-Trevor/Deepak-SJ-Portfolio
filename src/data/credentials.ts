import { CodingProfile, CourseItem } from '../types';

export const coursesData: CourseItem[] = [
  {
    id: 'nptel-r',
    provider: 'NPTEL',
    title: 'Foundations of R Software',
    details: 'Score: 53%',
  },
  {
    id: 'nptel-privacy',
    provider: 'NPTEL',
    title: 'Privacy and Security in Online Social Media',
    details: 'Score: 66%',
  },
];

export const codingProfilesData: CodingProfile[] = [
  {
    id: 'github',
    platform: 'GitHub',
    handle: 'Deepak-Trevor',
    url: 'https://github.com/Deepak-Trevor',
    summary: 'Source repositories for software development and AI/ML projects.',
  },
  {
    id: 'hackerrank',
    platform: 'HackerRank',
    handle: 'Profile link pending verification',
    summary: 'Profile URL and verified achievements will be linked once provided.',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: 'Profile link pending verification',
    summary: 'Profile URL and verified details will be linked once provided.',
  },
];
