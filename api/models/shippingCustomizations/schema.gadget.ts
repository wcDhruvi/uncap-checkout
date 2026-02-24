import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shippingCustomizations" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "WwJO4BSmE0xx",
  fields: {
    conditionType: {
      type: "enum",
      default: "AND",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["AND", "OR"],
      storageKey: "gjNeKJyRHNpB",
    },
    conditions: {
      type: "json",
      default: [],
      storageKey: "vjeQN3ycuBqL",
    },
    functionType: {
      type: "enum",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["rename", "hide", "reorder"],
      storageKey: "uZtDVUrg6ZHf",
    },
    shippingId: { type: "string", storageKey: "6ySFAJOr73_F" },
    shippingMethods: {
      type: "json",
      default: [],
      storageKey: "QtJyDPrtlxM6",
    },
    shop: {
      type: "belongsTo",
      parent: { model: "shopifyShop" },
      storageKey: "4VSShp6gqxSV",
    },
    status: {
      type: "boolean",
      default: true,
      storageKey: "-SqEyxVbbL4f",
    },
    title: { type: "string", storageKey: "ESw-KWWsKiV0" },
  },
};
