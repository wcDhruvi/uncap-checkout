import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "AppPlan" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "y9PXGhZPML2v",
  fields: {
    currency: {
      type: "string",
      default: "USD",
      storageKey: "At5niNlDAAVZ",
    },
    description: { type: "string", storageKey: "DrEbbSPA7NcB" },
    monthlyPrice: { type: "string", storageKey: "tI2IMPxPjfwb" },
    name: { type: "string", storageKey: "DO8tn9Mp-Alx" },
    shop: {
      type: "hasMany",
      children: { model: "shopifyShop", belongsToField: "AppPlan" },
      storageKey: "tNxPd5OSyx7K",
    },
    trialDays: { type: "number", storageKey: "KylvzjBygc5i" },
  },
};
