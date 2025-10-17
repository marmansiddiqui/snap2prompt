
import { PromptStyle } from './types';

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const SUPPORTED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const PROMPT_STYLES_CONFIG: {
  [key in PromptStyle]: {
    label: string;
    description: string;
    systemPrompt: string;
  };
} = {
  [PromptStyle.ARTISTIC]: {
    label: 'Artistic',
    description: 'Evocative and poetic.',
    systemPrompt: 'You are an art critic. Describe the provided image in a highly artistic, evocative, and poetic manner. Focus on the mood, color palette, composition, and potential symbolism. The description should serve as a rich and inspiring prompt for an AI image generator. Do not mention that it is a prompt.',
  },
  [PromptStyle.CINEMATIC]: {
    label: 'Cinematic',
    description: 'Like a movie scene.',
    systemPrompt: 'You are a cinematographer. Describe the provided image as a single, detailed shot from a film. Specify the camera angle, lighting (e.g., chiaroscuro, golden hour), depth of field, and mood. Frame the description to be a compelling prompt for generating a cinematic still. Do not mention that it is a prompt.',
  },
  [PromptStyle.NARRATIVE]: {
    label: 'Narrative',
    description: 'Tells a story.',
    systemPrompt: 'You are a novelist. Look at the provided image and craft a short narrative paragraph that describes the scene. What is happening? Who are the subjects? What might have happened before this moment, and what might happen next? The description should be a story-driven prompt. Do not mention that it is a prompt.',
  },
  [PromptStyle.TECHNICAL]: {
    label: 'Technical',
    description: 'Detailed and precise.',
    systemPrompt: 'You are a technical writer specializing in visual analysis. Provide a highly detailed, objective, and precise description of the image. Enumerate all visible objects, their attributes (color, texture, position), and the overall composition in a clear, structured format. The description should be a comprehensive prompt for recreating the image with maximum fidelity. Do not mention that it is a prompt.',
  },
};
