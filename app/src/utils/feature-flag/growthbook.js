import { GrowthBook } from "@growthbook/growthbook";

/**
 * Local-only: GrowthBook never talks to cdn.growthbook.io.
 * Features resolve to defaults / offline values only.
 */
export const growthbook = new GrowthBook({
  enableDevMode: true,
});

// Block any accidental network load
growthbook.loadFeatures = async () => undefined;
growthbook.refreshFeatures = async () => undefined;

export const initGrowthbook = (_user, userAttributes) => {
  initGrowthbookAttributes(null, null, userAttributes);
};

export const initGrowthbookAttributes = (id, email, userAttributes) => {
  growthbook.setAttributes({
    ...userAttributes,
    id: id,
    email: email,
  });
};

export const updateGrowthbookAttributes = (newAttributes = {}) => {
  const attributes = { ...growthbook.getAttributes(), ...newAttributes };
  growthbook.setAttributes(attributes);
};
