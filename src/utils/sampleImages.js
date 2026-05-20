/**
 * Sample images data — 10 images per class, served from /samples/
 * File names correspond to actual files in public/samples/{class}/
 */

export const SAMPLE_IMAGES = {
  Clean: [
    'Clean (105).jpg',
    'Clean (118).jpg',
    'Clean (148).jpg',
    'Clean (158).jpg',
    'Clean (181).jpg',
    'Clean (182).jpg',
    'Clean (191).jpg',
    'Clean (38).jpg',
    'Clean (48).jpg',
    'Clean (56).jpg',
  ],
  Dusty: [
    'Dust (164).jpg',
    'Dust (169).jpg',
    'Dust (170).jpg',
    'Dust (181).jpg',
    'Dust (182).jpg',
    'Dust (183).jpg',
    'Dust (184).jpg',
    'Dust (185).jpg',
    'Dust (186).jpg',
    'Dust (187).jpg',
  ],
  'Bird-drop': [
    'Bird (174).jpg',
    'Bird (190).jpg',
    'Bird (191).jpg',
    'Bird (192).jpg',
    'Bird (193).jpg',
    'Bird (194).jpg',
    'Bird (195).jpg',
    'Bird (196).jpg',
    'Bird (197).jpg',
    'Bird (38).jpg',
  ],
  'Snow-covered': [
    'Snow (106).jpg',
    'Snow (111).jpg',
    'Snow (115).jpg',
    'Snow (24).jpg',
    'Snow (38).jpg',
    'Snow (45).jpg',
    'Snow (58).jpg',
    'Snow (59).jpg',
    'Snow (71).jpg',
    'Snow (98).jpg',
  ],
  'Electrical-damage': [
    'Electrical (12).jpg',
    'Electrical (22).jpg',
    'Electrical (33).jpg',
    'Electrical (48).jpg',
    'Electrical (49).jpg',
    'Electrical (50).jpg',
    'Electrical (76).jpg',
    'Electrical (77).jpg',
    'Electrical (80).jpg',
    'Electrical (84).jpg',
  ],
  'Physical-Damage': [
    'Physical (10).jpg',
    'Physical (14).jpg',
    'Physical (32).jpg',
    'Physical (36).jpg',
    'Physical (39).jpg',
    'Physical (4).jpg',
    'Physical (46).jpg',
    'Physical (55).jpg',
    'Physical (65).jpg',
    'Physical (68).jpg',
  ],
};

/**
 * Map class names to sample folder names (handles case differences)
 */
const FOLDER_MAP = {
  Clean: 'Clean',
  Dusty: 'Dusty',
  'Bird-drop': 'Bird-drop',
  'Snow-covered': 'Snow-Covered',
  'Electrical-damage': 'Electrical-damage',
  'Physical-Damage': 'Physical-Damage',
};

/**
 * Get the URL path for a sample image
 */
export function getSampleImageUrl(className, fileName) {
  const folder = FOLDER_MAP[className] || className;
  return `./samples/${encodeURIComponent(folder)}/${encodeURIComponent(fileName)}`;
}
