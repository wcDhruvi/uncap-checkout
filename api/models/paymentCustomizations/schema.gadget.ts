import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "paymentCustomizations" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "fbEoZsEN6QZv",
  fields: {
    conditionType: {
      type: "enum",
      default: "AND",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["AND", "OR"],
      storageKey: "YaGOG8GWSttQ",
      filterIndex: false,
      searchIndex: false,
    },
    conditions: {
      type: "json",
      default: [],
      storageKey: "N6nefnac9smI",
      filterIndex: false,
      searchIndex: false,
    },
    functionType: {
      type: "enum",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["rename", "hide", "reorder"],
      storageKey: "k-IiWa73tQoJ",
      filterIndex: false,
      searchIndex: false,
    },
    paymentId: {
      type: "string",
      storageKey: "g4wntZE2xfgU",
      filterIndex: false,
      searchIndex: false,
    },
    paymentMethods: {
      type: "json",
      default: [],
      storageKey: "Oyn3nPNkr7Q5",
      filterIndex: false,
      searchIndex: false,
    },
    shop: {
      type: "belongsTo",
      parent: { model: "shopifyShop" },
      storageKey: "dbJikykMFww4",
      searchIndex: false,
    },
    status: {
      type: "boolean",
      default: true,
      storageKey: "ZDJCohgKc0sK",
      searchIndex: false,
    },
    title: {
      type: "string",
      storageKey: "EGjmNY7hgCfJ",
      filterIndex: false,
      searchIndex: false,
    },
  },
  searchIndex: false,
};
