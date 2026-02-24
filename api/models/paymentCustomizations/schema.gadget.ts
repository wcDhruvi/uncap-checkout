import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "paymentCustomizations" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "fbEoZsEN6QZv",
  fields: {
    conditionType: {
      type: "enum",
      default: "AND",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["AND", "OR"],
      storageKey: "YaGOG8GWSttQ",
    },
    conditions: {
      type: "json",
      default: [],
      storageKey: "N6nefnac9smI",
    },
    functionType: {
      type: "enum",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["rename", "hide", "reorder"],
      storageKey: "k-IiWa73tQoJ",
    },
    paymentId: { type: "string", storageKey: "g4wntZE2xfgU" },
    paymentMethods: {
      type: "json",
      default: [],
      storageKey: "Oyn3nPNkr7Q5",
    },
    shop: {
      type: "belongsTo",
      parent: { model: "shopifyShop" },
      storageKey: "dbJikykMFww4",
    },
    status: {
      type: "boolean",
      default: true,
      storageKey: "ZDJCohgKc0sK",
    },
    title: { type: "string", storageKey: "EGjmNY7hgCfJ" },
  },
};
