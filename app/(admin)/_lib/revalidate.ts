import { revalidatePath } from 'next/cache';

/**
 * Public pages are rendered statically, so every admin write must refresh the
 * pages that show the changed data (no redeploy needed).
 */
const publicPaths = {
  projects: () => {
    revalidatePath('/');
    revalidatePath('/portfolio');
    revalidatePath('/portfolio/[id]', 'page');
  },
  blogs: () => {
    revalidatePath('/blogs');
    revalidatePath('/blogs/[slug]', 'page');
  },
  jobs: () => {
    revalidatePath('/careers');
    revalidatePath('/careers/[slug]', 'page');
    revalidatePath('/careers/[slug]/apply', 'page');
  },
} as const;

export const revalidateContent = (kind: keyof typeof publicPaths) => {
  publicPaths[kind]();
  revalidatePath('/admin', 'layout');
};

export const revalidateAdmin = () => revalidatePath('/admin', 'layout');
