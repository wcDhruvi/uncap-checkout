import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "AppPlan" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "y9PXGhZPML2v",
  fields: {
    currency: {
      type: "string",
      default: "USD",
      storageKey: "At5niNlDAAVZ",
      filterIndex: false,
      searchIndex: false,
    },
    description: {
      type: "string",
      storageKey: "DrEbbSPA7NcB",
      filterIndex: false,
      searchIndex: false,
    },
    monthlyPrice: {
      type: "string",
      storageKey: "tI2IMPxPjfwb",
      filterIndex: false,
      searchIndex: false,
    },
    name: {
      type: "string",
      storageKey: "DO8tn9Mp-Alx",
      filterIndex: false,
      searchIndex: false,
    },
    shop: {
      type: "hasMany",
      children: { model: "shopifyShop", belongsToField: "AppPlan" },
      storageKey: "tNxPd5OSyx7K",
    },
    trialDays: {
      type: "number",
      storageKey: "KylvzjBygc5i",
      filterIndex: false,
      searchIndex: false,
    },
  },
  searchIndex: false,
};
