import type { SlugRule } from "sanity";

const URL_SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A slug becomes the page's web address, so a hand-typed "Navoiy, Uzbekistan"
 *  publishes fine but 404s on the live site. Block it in Studio instead. */
export const validateSlug = (Rule: SlugRule) =>
  Rule.required().custom((slug) => {
    const value = slug?.current;
    if (!value || URL_SAFE_SLUG.test(value)) return true;
    return 'Use only lowercase letters, numbers and hyphens, e.g. "navoiy-interior" — no spaces, commas or capitals. Click "Generate" next to the field to create one automatically.';
  });
