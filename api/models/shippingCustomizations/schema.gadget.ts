import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shippingCustomizations" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "WwJO4BSmE0xx",
  fields: {
    conditionType: {
      type: "enum",
      default: "AND",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["AND", "OR"],
      storageKey: "gjNeKJyRHNpB",
      filterIndex: false,
      searchIndex: false,
    },
    conditions: {
      type: "json",
      default: [],
      storageKey: "vjeQN3ycuBqL",
      filterIndex: false,
      searchIndex: false,
    },
    functionType: {
      type: "enum",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["rename", "hide", "reorder"],
      storageKey: "uZtDVUrg6ZHf",
      filterIndex: false,
      searchIndex: false,
    },
    shippingId: {
      type: "string",
      storageKey: "6ySFAJOr73_F",
      filterIndex: false,
      searchIndex: false,
    },
    shippingMethods: {
      type: "json",
      default: [],
      storageKey: "QtJyDPrtlxM6",
      filterIndex: false,
      searchIndex: false,
    },
    shop: {
      type: "belongsTo",
      parent: { model: "shopifyShop" },
      storageKey: "4VSShp6gqxSV",
      searchIndex: false,
    },
    status: {
      type: "boolean",
      default: true,
      storageKey: "-SqEyxVbbL4f",
      searchIndex: false,
    },
    title: {
      type: "string",
      storageKey: "ESw-KWWsKiV0",
      filterIndex: false,
      searchIndex: false,
    },
  },
  searchIndex: false,
};
